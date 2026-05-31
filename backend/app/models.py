from datetime import datetime
from . import db


class Categorie(db.Model):
    __tablename__ = "categories"

    id = db.Column(db.Integer, primary_key=True)
    nom = db.Column(db.String(100), nullable=False, unique=True)
    description = db.Column(db.Text, default="")

    produits = db.relationship("Produit", backref="categorie", lazy=True)

    def to_dict(self):
        return {
            "id": self.id,
            "nom": self.nom,
            "description": self.description,
        }


class Produit(db.Model):
    __tablename__ = "produits"

    id = db.Column(db.Integer, primary_key=True)
    nom = db.Column(db.String(150), nullable=False)
    reference = db.Column(db.String(100), nullable=False, unique=True)
    description = db.Column(db.Text, default="")
    categorie_id = db.Column(db.Integer, db.ForeignKey("categories.id"), nullable=False)
    seuil_alerte = db.Column(db.Integer, nullable=False, default=0)
    unite = db.Column(db.String(50), nullable=False, default="unité")

    mouvements = db.relationship("Mouvement", backref="produit", lazy=True)

    @property
    def quantite_stock(self):
        entrees = sum(m.quantite for m in self.mouvements if m.type == "entrée")
        sorties = sum(m.quantite for m in self.mouvements if m.type == "sortie")
        return entrees - sorties

    def to_dict(self):
        stock = self.quantite_stock
        return {
            "id": self.id,
            "nom": self.nom,
            "reference": self.reference,
            "description": self.description,
            "categorie_id": self.categorie_id,
            "categorie_nom": self.categorie.nom if self.categorie else None,
            "quantite_stock": stock,
            "seuil_alerte": self.seuil_alerte,
            "unite": self.unite,
            "en_alerte": stock <= self.seuil_alerte,
        }


class Mouvement(db.Model):
    __tablename__ = "mouvements"

    id = db.Column(db.Integer, primary_key=True)
    produit_id = db.Column(db.Integer, db.ForeignKey("produits.id"), nullable=False)
    type = db.Column(db.String(10), nullable=False)  # 'entrée' ou 'sortie'
    quantite = db.Column(db.Integer, nullable=False)
    motif = db.Column(db.String(255), default="")
    date = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "produit_id": self.produit_id,
            "produit_nom": self.produit.nom if self.produit else None,
            "type": self.type,
            "quantite": self.quantite,
            "motif": self.motif,
            "date": self.date.isoformat(),
        }
