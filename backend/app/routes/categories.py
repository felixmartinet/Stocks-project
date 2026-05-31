from flask import Blueprint, jsonify, request
from .. import db
from ..models import Categorie

bp = Blueprint("categories", __name__)


@bp.route("/categories", methods=["GET"])
def list_categories():
    categories = Categorie.query.order_by(Categorie.nom).all()
    return jsonify([c.to_dict() for c in categories])


@bp.route("/categories/<int:id>", methods=["GET"])
def get_categorie(id):
    cat = Categorie.query.get_or_404(id)
    return jsonify(cat.to_dict())


@bp.route("/categories", methods=["POST"])
def create_categorie():
    data = request.get_json()
    if not data or not data.get("nom", "").strip():
        return jsonify({"error": "Le champ 'nom' est obligatoire"}), 400

    if Categorie.query.filter_by(nom=data["nom"].strip()).first():
        return jsonify({"error": "Une catégorie avec ce nom existe déjà"}), 409

    cat = Categorie(
        nom=data["nom"].strip(),
        description=data.get("description", "").strip(),
    )
    db.session.add(cat)
    db.session.commit()
    return jsonify(cat.to_dict()), 201
