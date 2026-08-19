from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_login import LoginManager
from flask_migrate import Migrate
from flask_wtf.csrf import CSRFProtect
from config import Config

db = SQLAlchemy()
login_manager = LoginManager()
migrate = Migrate()
csrf = CSRFProtect()


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    import os
    for folder in (
        app.config["UPLOAD_FOLDER"],
        app.config["PROFILE_PIC_FOLDER"],
        app.config["PRODUCT_IMG_FOLDER"],
    ):
        os.makedirs(folder, exist_ok=True)

    db.init_app(app)
    migrate.init_app(app, db)
    csrf.init_app(app)

    login_manager.init_app(app)
    login_manager.login_view = "auth.login"
    login_manager.login_message_category = "info"

    from app.models import User
    from app.routes_main import register_context_processors

    @login_manager.user_loader
    def load_user(user_id):
        try:
            return User.query.get(int(user_id))
        except (ValueError, TypeError):
            return None

    register_context_processors(app)

    @app.template_filter("filters_to_query")
    def filters_to_query(args, page=1):
        items = []
        if args:
            for key in ("q", "category", "min_price", "max_price", "brand", "sort"):
                val = args.get(key)
                if val:
                    items.append(f"{key}={val}")
        items.append(f"page={page}")
        return "&".join(items)

    from app.routes_auth import auth_bp
    from app.routes_main import main_bp
    from app.routes_products import products_bp
    from app.routes_cart import cart_bp
    from app.routes_orders import orders_bp
    from app.routes_profile import profile_bp
    from app.routes_admin import admin_bp

    app.register_blueprint(auth_bp)
    app.register_blueprint(main_bp)
    app.register_blueprint(products_bp)
    app.register_blueprint(cart_bp)
    app.register_blueprint(orders_bp)
    app.register_blueprint(profile_bp)
    app.register_blueprint(admin_bp, url_prefix="/admin")

    @app.errorhandler(404)
    def not_found(err):
        from flask import render_template
        return render_template("errors/404.html"), 404

    @app.errorhandler(500)
    def server_error(err):
        from flask import render_template
        return render_template("errors/500.html"), 500

    @app.errorhandler(403)
    def forbidden(err):
        from flask import render_template
        return render_template("errors/404.html"), 403

    with app.app_context():
        db.create_all()
        from app.seed import seed_database
        seed_database()

    return app
