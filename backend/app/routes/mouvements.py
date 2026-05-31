from flask import Blueprint, jsonify, request
from datetime import datetime
from .. import db
from ..models import Mouvement, Produit

bp = Blueprint("mouvements", __name__)

TYPES_VALIDES = {"entrée", "sortie"}


@bp.route("/mouvements", methods=["GET"])
def list_mouvements():
    produit_id = request.args.get("produit_id", type=int)
    type_filtre = request.args.get("type")

    query = Mouvement.query
    if produit_id:
        query = query.filter_by(produit_id=produit_id)
    if type_filtre in TYPES_VALIDES:
        query = query.filter_by(type=type_filtre)

    mouvements = query.order_by(Mouvement.date.desc()).all()
    return jsonify([m.to_dict() for m in mouvements])


@bp.route("/mouvements", methods=["POST"])
def create_mouvement():
    data = request.get_json()
    if not data:
        return jsonify({"error": "Corps de requête manquant"}), 400

    produit_id = data.get("produit_id")
    type_mouv = data.get("type")
    quantite = data.get("quantite")
    motif = data.get("motif", "").strip()

    if not produit_id:
        return jsonify({"error": "Le champ 'produit_id' est obligatoire"}), 400
    if type_mouv not in TYPES_VALIDES:
        return jsonify({"error": "Le type doit être 'entrée' ou 'sortie'"}), 400
    if not isinstance(quantite, int) or quantite <= 0:
        return jsonify({"error": "La quantité doit être un entier strictement positif"}), 400

    produit = Produit.query.get(produit_id)
    if not produit:
        return jsonify({"error": "Produit introuvable"}), 404

    if type_mouv == "sortie" and quantite > produit.quantite_stock:
        return jsonify({
            "error": f"Stock insuffisant. Stock disponible : {produit.quantite_stock} {produit.unite}"
        }), 422

    mouvement = Mouvement(
        produit_id=produit_id,
        type=type_mouv,
        quantite=quantite,
        motif=motif,
        date=datetime.utcnow(),
    )
    db.session.add(mouvement)
    db.session.commit()
    return jsonify(mouvement.to_dict()), 201
