from flask import Blueprint, jsonify, request
from .. import db
from ..models import Produit, Categorie, Mouvement

bp = Blueprint("produits", __name__)


@bp.route("/produits", methods=["GET"])
def list_produits():
    produits = Produit.query.order_by(Produit.nom).all()
    return jsonify([p.to_dict() for p in produits])


@bp.route("/produits/alertes", methods=["GET"])
def list_alertes():
    # Retourne les produits dont le stock calculé est <= seuil_alerte
    produits = Produit.query.all()
    en_alerte = [p for p in produits if p.quantite_stock <= p.seuil_alerte]
    return jsonify([p.to_dict() for p in en_alerte])


@bp.route("/produits/<int:id>", methods=["GET"])
def get_produit(id):
    p = Produit.query.get_or_404(id)
    return jsonify(p.to_dict())


@bp.route("/produits", methods=["POST"])
def create_produit():
    data = request.get_json()
    errors = _validate_produit(data)
    if errors:
        return jsonify({"error": errors}), 400

    if Produit.query.filter_by(reference=data["reference"].strip()).first():
        return jsonify({"error": "Un produit avec cette référence existe déjà"}), 409

    if not Categorie.query.get(data["categorie_id"]):
        return jsonify({"error": "Catégorie introuvable"}), 404

    p = Produit(
        nom=data["nom"].strip(),
        reference=data["reference"].strip(),
        description=data.get("description", "").strip(),
        categorie_id=data["categorie_id"],
        seuil_alerte=data.get("seuil_alerte", 0),
        unite=data.get("unite", "unité").strip(),
    )
    db.session.add(p)
    db.session.commit()
    return jsonify(p.to_dict()), 201


@bp.route("/produits/<int:id>", methods=["PUT"])
def update_produit(id):
    p = Produit.query.get_or_404(id)
    data = request.get_json()
    errors = _validate_produit(data)
    if errors:
        return jsonify({"error": errors}), 400

    ref_existant = Produit.query.filter_by(reference=data["reference"].strip()).first()
    if ref_existant and ref_existant.id != id:
        return jsonify({"error": "Un autre produit avec cette référence existe déjà"}), 409

    if not Categorie.query.get(data["categorie_id"]):
        return jsonify({"error": "Catégorie introuvable"}), 404

    p.nom = data["nom"].strip()
    p.reference = data["reference"].strip()
    p.description = data.get("description", "").strip()
    p.categorie_id = data["categorie_id"]
    p.seuil_alerte = data.get("seuil_alerte", 0)
    p.unite = data.get("unite", "unité").strip()

    db.session.commit()
    return jsonify(p.to_dict())


@bp.route("/produits/<int:id>", methods=["DELETE"])
def delete_produit(id):
    p = Produit.query.get_or_404(id)
    if Mouvement.query.filter_by(produit_id=id).first():
        return jsonify({"error": "Impossible de supprimer un produit ayant des mouvements"}), 409
    db.session.delete(p)
    db.session.commit()
    return jsonify({"message": "Produit supprimé"}), 200


def _validate_produit(data):
    if not data:
        return "Corps de requête manquant"
    if not data.get("nom", "").strip():
        return "Le champ 'nom' est obligatoire"
    if not data.get("reference", "").strip():
        return "Le champ 'reference' est obligatoire"
    if not data.get("categorie_id"):
        return "Le champ 'categorie_id' est obligatoire"
    seuil = data.get("seuil_alerte", 0)
    if not isinstance(seuil, int) or seuil < 0:
        return "Le seuil d'alerte doit être un entier positif ou nul"
    return None
