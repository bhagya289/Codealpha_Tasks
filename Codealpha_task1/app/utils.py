import uuid
import unicodedata
from flask import url_for, current_app


def slugify(value):
    value = str(value).strip().lower()
    value = unicodedata.normalize("NFKD", value)
    value = value.encode("ascii", "ignore").decode("ascii")
    import re
    value = re.sub(r"[^\w\s-]", "", value)
    value = re.sub(r"[-\s]+", "-", value)
    return value.strip("-")


def generate_order_id():
    return f"ORD-{uuid.uuid4().hex[:8].upper()}"


def allowed_file(filename):
    allowed = current_app.config.get("ALLOWED_IMAGE_EXTENSIONS", set())
    return (
        "." in filename
        and filename.rsplit(".", 1)[1].lower() in allowed
    )


def save_upload(file_storage, folder, prefix="img"):
    import os
    from werkzeug.utils import secure_filename
    if not file_storage or not allowed_file(file_storage.filename):
        return None
    ext = file_storage.filename.rsplit(".", 1)[1].lower()
    filename = f"{prefix}_{uuid.uuid4().hex[:8]}.{ext}"
    os.makedirs(folder, exist_ok=True)
    file_storage.save(os.path.join(folder, filename))
    return filename


def calc_totals(cart_items, discount=0.0):
    subtotal = sum(item.subtotal for item in cart_items)
    tax = round(subtotal * current_app.config["TAX_RATE"], 2)
    shipping = 0.0
    if subtotal > 0 and subtotal < current_app.config["FREE_SHIPPING_THRESHOLD"]:
        shipping = current_app.config["SHIPPING_COST"]
    grand_total = max(0, subtotal + tax + shipping - discount)
    return {
        "subtotal": round(subtotal, 2),
        "tax": tax,
        "shipping": shipping,
        "discount": round(discount, 2),
        "grand_total": round(grand_total, 2),
    }


def apply_coupon(code, subtotal):
    from app.models import Coupon
    if not code:
        return 0, None
    coupon = Coupon.query.filter_by(code=code.upper(), active=True).first()
    if not coupon:
        return 0, "Invalid or expired coupon code."
    disc = (subtotal * coupon.discount_percent) / 100
    if coupon.max_discount and disc > coupon.max_discount:
        disc = coupon.max_discount
    return round(disc, 2), None
