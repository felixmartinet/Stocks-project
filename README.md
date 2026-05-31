# Gestionnaire de Stock — ESME Projet 3

Application web de gestion de stock : produits, catégories, mouvements (entrées/sorties), alertes de seuil.

## Stack technique

- **Backend** : Python 3.11 + Flask + SQLAlchemy
- **Base de données** : PostgreSQL 15
- **Frontend** : React 18 + Vite
- **Conteneurisation** : Docker + docker-compose

## Lancement

```bash
docker-compose up --build
```

- Frontend : http://localhost:3000
- API Backend : http://localhost:5000

## API REST

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | /produits | Liste tous les produits avec stock actuel |
| POST | /produits | Créer un produit |
| PUT | /produits/<id> | Modifier un produit |
| DELETE | /produits/<id> | Supprimer un produit (si aucun mouvement) |
| GET | /produits/alertes | Produits sous leur seuil d'alerte |
| GET | /categories | Liste toutes les catégories |
| POST | /categories | Créer une catégorie |
| GET | /mouvements | Liste tous les mouvements |
| POST | /mouvements | Enregistrer une entrée ou sortie |

## Structure du projet

```
stock-manager/
├── backend/
│   ├── app/
│   │   ├── __init__.py       # Factory Flask + SQLAlchemy
│   │   ├── models.py         # Modèles Produit, Catégorie, Mouvement
│   │   └── routes/           # Blueprints Flask
│   ├── run.py
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── api/              # Appels HTTP vers le backend
│   │   ├── components/       # Composants réutilisables
│   │   ├── pages/            # Vues principales
│   │   └── App.jsx
│   ├── package.json
│   └── Dockerfile
└── docker-compose.yml
```
