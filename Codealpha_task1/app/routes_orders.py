import io
from flask import Blueprint, render_template, redirect, url_for, request, flash, send_file
from flask_login import login_required, current_user
from app import db
from app.models import Product, CartItem, Order, OrderItem, Coupon
from app.forms import CheckoutForm
from app.utils import calc_totals, apply_coupon, generate_order_id

orders_bp = Blueprint("orders", __name__)


@orders_bp.route("/checkout", methods=["GET", "POST"])
@login_required
def checkout():
    items = CartItem.query.filter_by(user_id=current_user.id).all()
    if not items:
        flash("Your cart is empty.", "info")
        return redirect(url_for("cart.view"))

    coupon_code = request.args.get("coupon_code") or (request.form.get("coupon_code") if request.method == "POST" else None) or ""
    totals = calc_totals(items)
    discount, coupon_err = apply_coupon(coupon_code, totals["subtotal"])
    totals = calc_totals(items, discount)

    form = CheckoutForm()
    if request.method == "GET":
        addr_parts = [current_user.address, current_user.city, current_user.state, current_user.pincode]
        addr = ", ".join([a for a in addr_parts if a])
        form.shipping_address.data = addr
        form.billing_address.data = addr

    if form.validate_on_submit():
        coupon_code = form.coupon_code.data.strip().upper()
        discount, err = apply_coupon(coupon_code, totals["subtotal"])
        if err and coupon_code:
            flash(err, "danger")
            return render_template("orders/checkout.html", form=form, items=items, totals=totals)

        order = Order(
            order_id=generate_order_id(),
            user_id=current_user.id,
            total=totals["subtotal"],
            tax=totals["tax"],
            shipping=totals["shipping"],
            discount=discount,
            grand_total=totals["grand_total"] - 0,
            payment_method=form.payment_method.data,
            payment_status="Unpaid" if form.payment_method.data == "COD" else "Paid",
            shipping_address=form.shipping_address.data,
            billing_address=form.billing_address.data,
            coupon_code=coupon_code or None,
        )
        db.session.add(order)
        db.session.commit()

        for item in items:
            oi = OrderItem(
                order_id=order.id,
                product_id=item.product_id,
                product_name=item.product.name,
                product_image=item.product.main_image,
                price=item.product.final_price,
                quantity=item.quantity,
                subtotal=item.subtotal,
            )
            db.session.add(oi)
            if item.product.stock >= item.quantity:
                item.product.stock -= item.quantity

        CartItem.query.filter_by(user_id=current_user.id).delete()
        db.session.commit()
        flash(f"Order placed successfully! Your order ID is {order.order_id}.", "success")
        return redirect(url_for("orders.confirmation", order_id=order.order_id))

    return render_template("orders/checkout.html", form=form, items=items, totals=totals)


@orders_bp.route("/orders")
@login_required
def list_orders():
    orders = Order.query.filter_by(user_id=current_user.id).order_by(
        Order.created_at.desc()).all()
    return render_template("orders/list.html", orders=orders)


@orders_bp.route("/orders/<order_id>")
@login_required
def detail(order_id):
    order = Order.query.filter_by(order_id=order_id).first_or_404()
    if order.user_id != current_user.id and not current_user.is_admin:
        flash("Access denied.", "danger")
        return redirect(url_for("orders.list_orders"))
    return render_template("orders/detail.html", order=order)


@orders_bp.route("/orders/<order_id>/confirmation")
@login_required
def confirmation(order_id):
    order = Order.query.filter_by(order_id=order_id).first_or_404()
    if order.user_id != current_user.id and not current_user.is_admin:
        flash("Access denied.", "danger")
        return redirect(url_for("orders.list_orders"))
    return render_template("orders/confirmation.html", order=order)


@orders_bp.route("/orders/<order_id>/cancel")
@login_required
def cancel(order_id):
    order = Order.query.filter_by(order_id=order_id).first_or_404()
    if order.user_id != current_user.id and not current_user.is_admin:
        flash("Access denied.", "danger")
        return redirect(url_for("orders.list_orders"))
    if order.status in ("Delivered", "Cancelled"):
        flash("This order cannot be cancelled.", "warning")
        return redirect(url_for("orders.detail", order_id=order.order_id))
    order.status = "Cancelled"
    for item in order.items:
        product = Product.query.get(item.product_id)
        if product:
            product.stock += item.quantity
    db.session.commit()
    flash("Order has been cancelled.", "info")
    return redirect(url_for("orders.detail", order_id=order.order_id))


@orders_bp.route("/orders/<order_id>/invoice")
@login_required
def invoice(order_id):
    order = Order.query.filter_by(order_id=order_id).first_or_404()
    if order.user_id != current_user.id and not current_user.is_admin:
        flash("Access denied.", "danger")
        return redirect(url_for("orders.list_orders"))

    from reportlab.lib.pagesizes import A4
    from reportlab.lib.units import mm
    from reportlab.lib import colors
    from reportlab.platypus import (
        SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
    )
    from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=A4, topMargin=20*mm, bottomMargin=20*mm)
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle("Title", parent=styles["Title"], fontSize=22, textColor=colors.HexColor("#1a1a2e"))
    subtitle = ParagraphStyle("Sub", parent=styles["Normal"], fontSize=10, textColor=colors.grey)
    elements = []

    elements.append(Paragraph("ShopFlux", title_style))
    elements.append(Paragraph("Your Online Store &mdash; Invoice", subtitle))
    elements.append(Spacer(1, 12*mm))

    info = [
        ["Order ID:", order.order_id, "Date:", order.created_at.strftime("%d %b %Y")],
        ["Customer:", current_user.name, "Payment:", order.payment_method],
        ["Status:", order.status, "Payment Status:", order.payment_status],
    ]
    t = Table(info, colWidths=[25*mm, 55*mm, 30*mm, 50*mm])
    t.setStyle(TableStyle([
        ("FONTNAME", (0, 0), (0, -1), "Helvetica-Bold"),
        ("FONTNAME", (2, 0), (2, -1), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, -1), 9),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]))
    elements.append(t)
    elements.append(Spacer(1, 8*mm))

    data = [["#", "Product", "Qty", "Price (Rs.)", "Subtotal (Rs.)"]]
    for idx, item in enumerate(order.items, 1):
        data.append([
            str(idx), item.product_name, str(item.quantity),
            f"{item.price:.2f}", f"{item.subtotal:.2f}"
        ])
    data.append(["", "", "", "Subtotal:", f"{order.total:.2f}"])
    data.append(["", "", "", "Tax:", f"{order.tax:.2f}"])
    data.append(["", "", "", "Shipping:", f"{order.shipping:.2f}"])
    if order.discount:
        data.append(["", "", "", "Discount:", f"-{order.discount:.2f}"])
    data.append(["", "", "", "Grand Total:", f"{order.grand_total:.2f}"])

    tbl = Table(data, colWidths=[10*mm, 75*mm, 15*mm, 30*mm, 30*mm])
    tbl.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#1a1a2e")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, -1), 9),
        ("ALIGN", (2, 0), (-1, -1), "RIGHT"),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#cccccc")),
        ("ROWBACKGROUNDS", (0, 1), (-1, -6), [colors.white, colors.HexColor("#f7f7f9")]),
        ("FONTNAME", (3, -5), (3, -1), "Helvetica-Bold"),
        ("BACKGROUND", (3, -1), (-1, -1), colors.HexColor("#e8f5e9")),
        ("TOPPADDING", (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ]))
    elements.append(tbl)
    elements.append(Spacer(1, 8*mm))

    elements.append(Paragraph("<b>Shipping Address:</b>", styles["Normal"]))
    elements.append(Paragraph(order.shipping_address.replace("\n", "<br/>"), styles["Normal"]))
    elements.append(Spacer(1, 4*mm))
    elements.append(Paragraph("<b>Billing Address:</b>", styles["Normal"]))
    elements.append(Paragraph(order.billing_address.replace("\n", "<br/>"), styles["Normal"]))
    elements.append(Spacer(1, 10*mm))
    elements.append(Paragraph("Thank you for shopping with ShopFlux!", subtitle))

    doc.build(elements)
    buffer.seek(0)
    return send_file(
        buffer,
        as_attachment=True,
        download_name=f"invoice_{order.order_id}.pdf",
        mimetype="application/pdf",
    )
