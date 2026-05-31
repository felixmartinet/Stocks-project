import { useEffect, useState } from "react";
import { api } from "../api/client";

export default function Alertes() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.getAlertes()
      .then(setProduits)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Chargement…</p>;

  return (
    <div>
      <h1 className="page-title">Produits en alerte</h1>
      {error && <div className="error-msg">{error}</div>}
      {produits.length === 0 ? (
        <div className="card" style={{ color: "#22c55e", fontWeight: 600 }}>
          Aucun produit en alerte. Tous les stocks sont suffisants.
        </div>
      ) : (
        <div className="card">
          <table>
            <thead>
              <tr>
                <th>Référence</th>
                <th>Nom</th>
                <th>Catégorie</th>
                <th>Stock actuel</th>
                <th>Seuil d'alerte</th>
                <th>Unité</th>
              </tr>
            </thead>
            <tbody>
              {produits.map((p) => (
                <tr key={p.id}>
                  <td><code>{p.reference}</code></td>
                  <td>{p.nom}</td>
                  <td>{p.categorie_nom}</td>
                  <td style={{ color: "#ef4444", fontWeight: 700 }}>{p.quantite_stock}</td>
                  <td>{p.seuil_alerte}</td>
                  <td>{p.unite}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
