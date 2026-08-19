from flask import Blueprint, render_template, redirect, url_for, request, flash, jsonify
from flask_login import login_required, current_user
from app import db
from app.models import User, Category, Product, Order, OrderItem, Coupon
from app.forms import ProductForm, CategoryForm, CouponForm
from app.decorators import admin_required
from app.utils import slugify
from datetime import datetime, timedelta
from sqlalchemy import func

admin_bp = Blueprint("admin", __name__)


@admin_bp.route("/")
@login_required
@admin_required
def dashboard():
    total_users = User.query.filter_by(role="customer").count()
    total_products = Product.query.count()
    total_orders = Order.query.filter(Order.status != "Cancelled").count()
    revenue = db.session.query(func.coalesce(func.sum(Order.grand_total), 0)).filter(
        Order.status != "Cancelled").scalar()

    recent_orders = Order.query.order_by(Order.created_at.desc()).limit(5).all()
    low_stock = Product.query.filter(Product.stock <= 10).order_by(Product.stock.asc()).limit(5).all()

    monthly_data = []
    for i in range(5, -1, -1):
        start = datetime.utcnow().replace(day=1) - timedelta(days=i * 30)
        start = start.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
        end = (start.replace(day=28) + timedelta(days=4)).replace(day=1)
        orders_count = Order.query.filter(Order.created_at >= start, Order.created_at < end).count()
        revenue_month = db.session.query(func.coalesce(func.sum(Order.grand_total), 0)).filter(
            Order.created_at >= start, Order.created_at < end,
            Order.status != "Cancelled").scalar()
        monthly_data.append({
            "month": start.strftime("%b"),
            "orders": orders_count,
            "revenue": float(revenue_month),
        })

    return render_template(
        "admin/dashboard.html",
        total_users=total_users,
        total_products=total_products,
        total_orders=total_orders,
        revenue=revenue,
        recent_orders=recent_orders,
        low_stock=low_stock,
        monthly_data=monthly_data,
    )


@admin_bp.route("/products")
@login_required
@admin_required
def products():
    page = request.args.get("page", 1, type=int)
    pagination = Product.query.order_by(Product.created_at.desc()).paginate(
        page=page, per_page=10, error_out=False)
    return render_template("admin/products.html", products=pagination.items, pagination=pagination)


@admin_bp.route("/products/add", methods=["GET", "POST"])
@login_required
@admin_required
def add_product():
    form = ProductForm()
    form.category_id.choices = [(c.id, c.name) for c in Category.query.order_by(Category.name).all()]
    if form.validate_on_submit():
        product = Product(
            name=form.name.data,
            slug=slugify(form.name.data),
            description=form.description.data,
            price=form.price.data,
            discount_price=form.discount_price.data,
            category_id=form.category_id.data,
            brand=form.brand.data,
            stock=form.stock.data,
            main_image=form.main_image.data or "https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800",
            is_featured=form.is_featured.data,
            is_bestseller=form.is_bestseller.data,
            is_new_arrival=form.is_new_arrival.data,
            is_trending=form.is_trending.data,
        )
        db.session.add(product)
        db.session.commit()
        from app.models import ProductImage
        if form.main_image.data:
            db.session.add(ProductImage(product_id=product.id, image=form.main_image.data))
        db.session.commit()
        flash("Product added successfully.", "success")
        return redirect(url_for("admin.products"))
    return render_template("admin/product_form.html", form=form, title="Add Product")


@admin_bp.route("/products/<int:product_id>/edit", methods=["GET", "POST"])
@login_required
@admin_required
def edit_product(product_id):
    product = Product.query.get_or_404(product_id)
    form = ProductForm(obj=product)
    form.category_id.choices = [(c.id, c.name) for c in Category.query.order_by(Category.name).all()]
    if form.validate_on_submit():
        product.name = form.name.data
        product.slug = slugify(form.name.data)
        product.description = form.description.data
        product.price = form.price.data
        product.discount_price = form.discount_price.data
        product.category_id = form.category_id.data
        product.brand = form.brand.data
        product.stock = form.stock.data
        if form.main_image.data:
            product.main_image = form.main_image.data
        product.is_featured = form.is_featured.data
        product.is_bestseller = form.is_bestseller.data
        product.is_new_arrival = form.is_new_arrival.data
        product.is_trending = form.is_trending.data
        db.session.commit()
        flash("Product updated successfully.", "success")
        return redirect(url_for("admin.products"))
    return render_template("admin/product_form.html", form=form, title="Edit Product")


@admin_bp.route("/products/<int:product_id>/delete", methods=["POST"])
@login_required
@admin_required
def delete_product(product_id):
    product = Product.query.get_or_404(product_id)
    db.session.delete(product)
    db.session.commit()
    flash("Product deleted.", "info")
    return redirect(url_for("admin.products"))


@admin_bp.route("/categories")
@login_required
@admin_required
def categories():
    cats = Category.query.order_by(Category.name).all()
    return render_template("admin/categories.html", categories=cats)


@admin_bp.route("/categories/add", methods=["GET", "POST"])
@login_required
@admin_required
def add_category():
    form = CategoryForm()
    if form.validate_on_submit():
        cat = Category(
            name=form.name.data,
            slug=slugify(form.name.data),
            description=form.description.data,
            icon=form.icon.data or "fa-tags",
            image=form.image.data,
        )
        db.session.add(cat)
        db.session.commit()
        flash("Category added.", "success")
        return redirect(url_for("admin.categories"))
    return render_template("admin/category_form.html", form=form, title="Add Category")


@admin_bp.route("/categories/<int:cat_id>/edit", methods=["GET", "POST"])
@login_required
@admin_required
def edit_category(cat_id):
    cat = Category.query.get_or_404(cat_id)
    form = CategoryForm(obj=cat)
    if form.validate_on_submit():
        cat.name = form.name.data
        cat.slug = slugify(form.name.data)
        cat.description = form.description.data
        cat.icon = form.icon.data or "fa-tags"
        cat.image = form.image.data
        db.session.commit()
        flash("Category updated.", "success")
        return redirect(url_for("admin.categories"))
    return render_template("admin/category_form.html", form=form, title="Edit Category")


@admin_bp.route("/categories/<int:cat_id>/delete", methods=["POST"])
@login_required
@admin_required
def delete_category(cat_id):
    cat = Category.query.get_or_404(cat_id)
    if cat.products:
        flash("Cannot delete category with products. Reassign products first.", "danger")
        return redirect(url_for("admin.categories"))
    db.session.delete(cat)
    db.session.commit()
    flash("Category deleted.", "info")
    return redirect(url_for("admin.categories"))


@admin_bp.route("/users")
@login_required
@admin_required
def users():
    page = request.args.get("page", 1, type=int)
    pagination = User.query.order_by(User.created_at.desc()).paginate(
        page=page, per_page=10, error_out=False)
    return render_template("admin/users.html", users=pagination.items, pagination=pagination)


@admin_bp.route("/users/<int:user_id>/toggle-admin", methods=["POST"])
@login_required
@admin_required
def toggle_admin(user_id):
    user = User.query.get_or_404(user_id)
    if user.id == current_user.id:
        flash("You cannot change your own role.", "warning")
        return redirect(url_for("admin.users"))
    user.role = "admin" if user.role == "customer" else "customer"
    db.session.commit()
    flash(f"User role updated to {user.role}.", "success")
    return redirect(url_for("admin.users"))


@admin_bp.route("/orders")
@login_required
@admin_required
def orders():
    page = request.args.get("page", 1, type=int)
    status = request.args.get("status", "")
    query = Order.query
    if status:
        query = query.filter_by(status=status)
    pagination = query.order_by(Order.created_at.desc()).paginate(
        page=page, per_page=10, error_out=False)
    return render_template("admin/orders.html", orders=pagination.items, pagination=pagination, current_status=status)


@admin_bp.route("/orders/<int:order_id>/status", methods=["POST"])
@login_required
@admin_required
def update_order_status(order_id):
    order = Order.query.get_or_404(order_id)
    new_status = request.form.get("status")
    valid_statuses = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"]
    if new_status not in valid_statuses:
        flash("Invalid status.", "danger")
        return redirect(url_for("admin.orders"))
    if new_status == "Cancelled" and order.status != "Cancelled":
        for item in order.items:
            product = Product.query.get(item.product_id)
            if product:
                product.stock += item.quantity
    order.status = new_status
    if new_status == "Delivered":
        order.payment_status = "Paid"
    db.session.commit()
    flash("Order status updated.", "success")
    return redirect(url_for("admin.orders"))


@admin_bp.route("/coupons")
@login_required
@admin_required
def coupons():
    coupons = Coupon.query.order_by(Coupon.created_at.desc()).all()
    return render_template("admin/coupons.html", coupons=coupons)


@admin_bp.route("/coupons/add", methods=["GET", "POST"])
@login_required
@admin_required
def add_coupon():
    form = CouponForm()
    if form.validate_on_submit():
        coupon = Coupon(
            code=form.code.data.upper(),
            discount_percent=form.discount_percent.data,
            max_discount=form.max_discount.data or 500,
        )
        db.session.add(coupon)
        db.session.commit()
        flash("Coupon added.", "success")
        return redirect(url_for("admin.coupons"))
    return render_template("admin/coupon_form.html", form=form, title="Add Coupon")


@admin_bp.route("/coupons/<int:coupon_id>/delete", methods=["POST"])
@login_required
@admin_required
def delete_coupon(coupon_id):
    coupon = Coupon.query.get_or_404(coupon_id)
    db.session.delete(coupon)
    db.session.commit()
    flash("Coupon deleted.", "info")
    return redirect(url_for("admin.coupons"))
