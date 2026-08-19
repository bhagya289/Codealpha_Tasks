from flask import Blueprint, render_template, request, jsonify
from app.models import Category, Product, Review

main_bp = Blueprint("main", __name__)


def register_context_processors(app):
    @app.context_processor
    def inject_globals():
        return {"categories": Category.query.order_by(Category.name).all()}


@main_bp.context_processor
def _bp_globals():
    return {"categories": Category.query.order_by(Category.name).all()}




@main_bp.route("/")
def home():
    featured = Product.query.filter_by(is_featured=True).limit(8).all()
    new_arrivals = Product.query.filter_by(is_new_arrival=True).order_by(
        Product.created_at.desc()).limit(8).all()
    bestsellers = Product.query.filter_by(is_bestseller=True).limit(8).all()
    trending = Product.query.filter_by(is_trending=True).limit(8).all()
    reviews = Review.query.order_by(Review.created_at.desc()).limit(6).all()
    return render_template(
        "main/home.html",
        featured=featured,
        new_arrivals=new_arrivals,
        bestsellers=bestsellers,
        trending=trending,
        reviews=reviews,
    )


@main_bp.route("/search-suggestions")
def search_suggestions():
    q = request.args.get("q", "").strip()
    if len(q) < 2:
        return jsonify([])
    products = Product.query.filter(Product.name.ilike(f"%{q}%")).limit(8).all()
    return jsonify([
        {"id": p.id, "name": p.name, "image": p.main_image,
         "price": p.final_price, "url": f"/product/{p.slug}"}
        for p in products
    ])
