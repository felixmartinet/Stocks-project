import os
from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_cors import CORS

db = SQLAlchemy()
migrate = Migrate()


def create_app():
    app = Flask(__name__)

    app.config["SQLALCHEMY_DATABASE_URI"] = os.environ.get(
        "DATABASE_URL", "postgresql://stock_user:stock_pass@db:5432/stock_db"
    )
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    db.init_app(app)
    migrate.init_app(app, db)
    CORS(app)

    from .routes.categories import bp as cat_bp
    from .routes.produits import bp as prod_bp
    from .routes.mouvements import bp as mouv_bp

    app.register_blueprint(cat_bp)
    app.register_blueprint(prod_bp)
    app.register_blueprint(mouv_bp)

    with app.app_context():
        db.create_all()

    return app
