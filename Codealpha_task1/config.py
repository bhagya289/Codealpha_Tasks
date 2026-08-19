import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent


class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY", "dev-secret-key-change-in-production")

    SQLALCHEMY_DATABASE_URI = "sqlite:///" + str(BASE_DIR / "database.db")
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    UPLOAD_FOLDER = os.path.join(BASE_DIR, "static", "uploads")
    PROFILE_PIC_FOLDER = os.path.join(UPLOAD_FOLDER, "profiles")
    PRODUCT_IMG_FOLDER = os.path.join(UPLOAD_FOLDER, "products")
    ALLOWED_IMAGE_EXTENSIONS = {"png", "jpg", "jpeg", "gif", "webp"}
    MAX_IMAGE_SIZE = 2 * 1024 * 1024

    REMEMBER_COOKIE_DURATION = 60 * 60 * 24 * 30

    TAX_RATE = 0.08
    SHIPPING_COST = 50.0
    FREE_SHIPPING_THRESHOLD = 1000.0
