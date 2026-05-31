# Gestionnaire de Stock — ESME Projet 3

Application web de gestion de stock : produits, catégories, mouvements (entrées/sorties), alertes de seuil.

## Stack technique

- **Backend** : Python 3.11 + Flask + SQLAlchemy
- **Base de données** : PostgreSQL 15
- **Frontend** : React 18 + Vite
- **Conteneurisation** : Docker + docker-compose

## Lancement

### Prérequis
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installé et lancé

### Démarrer le projet

```bash
git clone https://github.com/felixmartinet/Stocks-project.git
cd Stocks-project
docker-compose up --build
```

C'est tout. Aucune installation manuelle supplémentaire n'est nécessaire.

- **Frontend** : http://localhost:3000
- **API Backend** : http://localhost:5001

### Arrêter le projet

```bash
docker-compose down
```

### Repartir de zéro (vider la base de données)

```bash
docker-compose down -v
docker-compose up --build
```

## Lancement sans Docker (manuel)

Si Docker n'est pas disponible, il est possible de lancer le projet manuellement.

### Prérequis à installer
- Python 3.11
- Node.js 20
- PostgreSQL (créer une base `stock_db` avec user `stock_user` / password `stock_pass`)

### Terminal 1 — Backend

```bash
cd backend
pip install -r requirements.txt
DATABASE_URL=postgresql://stock_user:stock_pass@localhost:5432/stock_db python run.py
```

L'API est disponible sur http://localhost:5000

### Terminal 2 — Frontend

```bash
cd frontend
npm install
VITE_API_URL=http://localhost:5000 npm run dev
```

L'interface est disponible sur http://localhost:5173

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
