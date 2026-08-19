from flask import Blueprint, render_template, redirect, url_for, request, flash, abort
from flask_login import login_required, current_user
from app import db
from app.models import Category, Product, ProductImage, Review
from app.forms import ReviewForm

products_bp = Blueprint("products", __name__)


@products_bp.route("/products")
def listing():
    page = request.args.get("page", 1, type=int)
    per_page = 9
    query = Product.query

    search = request.args.get("q", "").strip()
    if search:
        query = query.filter(Product.name.ilike(f"%{search}%"))

    category_id = request.args.get("category", type=int)
    if category_id:
        query = query.filter_by(category_id=category_id)

    brand = request.args.get("brand", "").strip()
    if brand:
        query = query.filter(Product.brand.ilike(f"%{brand}%"))

    min_price = request.args.get("min_price", type=float)
    max_price = request.args.get("max_price", type=float)
    if min_price is not None:
        query = query.filter(Product.price >= min_price)
    if max_price is not None:
        query = query.filter(Product.price <= max_price)

    sort = request.args.get("sort", "newest")
    if sort == "price_low":
        query = query.order_by(Product.price.asc())
    elif sort == "price_high":
        query = query.order_by(Product.price.desc())
    elif sort == "rating":
        query = query.order_by(Product.created_at.desc())
    elif sort == "newest":
        query = query.order_by(Product.created_at.desc())

    pagination = query.paginate(page=page, per_page=per_page, error_out=False)
    categories = Category.query.order_by(Category.name).all()
    brands = sorted({p.brand for p in Product.query.with_entities(Product.brand).distinct()})

    return render_template(
        "products/listing.html",
        products=pagination.items,
        pagination=pagination,
        categories=categories,
        brands=brands,
        filters=request.args,
    )


@products_bp.route("/product/<slug>")
def detail(slug):
    product = Product.query.filter_by(slug=slug).first_or_404()
    related = Product.query.filter(
        Product.category_id == product.category_id,
        Product.id != product.id,
    ).limit(4).all()
    form = ReviewForm()
    return render_template(
        "products/detail.html",
        product=product,
        related=related,
        form=form,
    )


@products_bp.route("/product/<int:product_id>/review", methods=["POST"])
@login_required
def add_review(product_id):
    product = Product.query.get_or_404(product_id)
    form = ReviewForm()
    if form.validate_on_submit():
        existing = Review.query.filter_by(
            product_id=product.id, user_id=current_user.id
        ).first()
        if existing:
            existing.rating = form.rating.data
            existing.comment = form.comment.data
        else:
            review = Review(
                product_id=product.id,
                user_id=current_user.id,
                rating=form.rating.data,
                comment=form.comment.data,
            )
            db.session.add(review)
        db.session.commit()
        flash("Thank you for your review!", "success")
    else:
        flash("Please provide a rating.", "danger")
    return redirect(url_for("products.detail", slug=product.slug))


@products_bp.route("/wishlist")
@login_required
def wishlist():
    items = current_user.wishlist
    return render_template("products/wishlist.html", items=items)


@products_bp.route("/wishlist/add/<int:product_id>")
@login_required
def add_to_wishlist(product_id):
    product = Product.query.get_or_404(product_id)
    existing = next((w for w in current_user.wishlist if w.product_id == product_id), None)
    if existing:
        db.session.delete(existing)
        flash("Removed from wishlist.", "info")
    else:
        from app.models import Wishlist
        db.session.add(Wishlist(user_id=current_user.id, product_id=product_id))
        flash("Added to wishlist!", "success")
    db.session.commit()
    return redirect(request.referrer or url_for("products.listing"))
