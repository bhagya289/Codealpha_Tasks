from flask import Blueprint, render_template, redirect, url_for, request, flash, jsonify, session
from flask_login import login_required, current_user
from app import db
from app.models import Product, CartItem, Coupon
from app.utils import calc_totals, apply_coupon

cart_bp = Blueprint("cart", __name__)


def get_cart_items():
    return CartItem.query.filter_by(user_id=current_user.id).all()


@cart_bp.route("/cart")
@login_required
def view():
    items = get_cart_items()
    totals = calc_totals(items)
    coupon_code = session.get("coupon_code", "")
    discount, coupon_err = apply_coupon(coupon_code, totals["subtotal"])
    totals = calc_totals(items, discount)
    coupon = Coupon.query.filter_by(code=coupon_code).first() if coupon_code else None
    return render_template(
        "cart/view.html",
        items=items,
        totals=totals,
        coupon_code=coupon_code,
        coupon=coupon,
        coupon_err=coupon_err,
    )


@cart_bp.route("/cart/add/<int:product_id>", methods=["POST"])
@login_required
def add(product_id):
    product = Product.query.get_or_404(product_id)
    quantity = request.form.get("quantity", 1, type=int)
    if quantity < 1:
        quantity = 1
    item = CartItem.query.filter_by(
        user_id=current_user.id, product_id=product_id
    ).first()
    if item:
        item.quantity += quantity
    else:
        item = CartItem(
            user_id=current_user.id,
            product_id=product_id,
            quantity=min(quantity, product.stock or 1),
        )
        db.session.add(item)
    db.session.commit()
    flash(f"{product.name} added to cart.", "success")
    return redirect(request.referrer or url_for("cart.view"))


@cart_bp.route("/cart/update/<int:item_id>", methods=["POST"])
@login_required
def update(item_id):
    item = CartItem.query.get_or_404(item_id)
    if item.user_id != current_user.id:
        flash("Not allowed.", "danger")
        return redirect(url_for("cart.view"))
    quantity = request.form.get("quantity", 1, type=int)
    if quantity < 1:
        quantity = 1
    if quantity > item.product.stock:
        flash(f"Only {item.product.stock} in stock.", "warning")
        quantity = item.product.stock
    item.quantity = quantity
    db.session.commit()
    flash("Cart updated.", "success")
    return redirect(url_for("cart.view"))


@cart_bp.route("/cart/remove/<int:item_id>")
@login_required
def remove(item_id):
    item = CartItem.query.get_or_404(item_id)
    if item.user_id != current_user.id:
        flash("Not allowed.", "danger")
        return redirect(url_for("cart.view"))
    db.session.delete(item)
    db.session.commit()
    flash("Item removed from cart.", "info")
    return redirect(url_for("cart.view"))


@cart_bp.route("/cart/clear")
@login_required
def clear():
    CartItem.query.filter_by(user_id=current_user.id).delete()
    session.pop("coupon_code", None)
    db.session.commit()
    flash("Cart cleared.", "info")
    return redirect(url_for("cart.view"))


@cart_bp.route("/cart/apply-coupon", methods=["POST"])
@login_required
def apply_coupon_route():
    code = request.form.get("coupon_code", "").strip().upper()
    if not code:
        session.pop("coupon_code", None)
        flash("Please enter a coupon code.", "warning")
        return redirect(url_for("cart.view"))
    items = get_cart_items()
    subtotal = sum(i.subtotal for i in items)
    discount, err = apply_coupon(code, subtotal)
    if err:
        session.pop("coupon_code", None)
        flash(err, "danger")
    else:
        session["coupon_code"] = code
        flash(f"Coupon applied! You save Rs. {discount:.2f}", "success")
    return redirect(url_for("cart.view"))


@cart_bp.route("/cart/remove-coupon")
@login_required
def remove_coupon():
    session.pop("coupon_code", None)
    flash("Coupon removed.", "info")
    return redirect(url_for("cart.view"))


@cart_bp.route("/cart/count")
@login_required
def count():
    total = sum(i.quantity for i in get_cart_items())
    return jsonify({"count": total})
