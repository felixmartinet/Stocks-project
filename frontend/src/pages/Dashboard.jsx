import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";

export default function Dashboard() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const load = () => {
    setLoading(true);
    api.getProduits()
      .then(setProduits)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (p) => {
    if (!confirm(`Supprimer "${p.nom}" ?`)) return;
    try {
      await api.deleteProduit(p.id);
      setMsg(`Produit "${p.nom}" supprimé.`);
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  if (loading) return <p>Chargement…</p>;

  return (
    <div>
      <h1 className="page-title">Tableau de bord</h1>
      {error && <div className="error-msg">{error}</div>}
      {msg   && <div className="success-msg">{msg}</div>}
      <div className="card">
        <table>
          <thead>
            <tr>
              <th>Référence</th>
              <th>Nom</th>
              <th>Catégorie</th>
              <th>Stock</th>
              <th>Unité</th>
              <th>Seuil</th>
              <th>État</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {produits.length === 0 && (
              <tr><td colSpan={8} style={{ textAlign: "center", color: "#94a3b8" }}>Aucun produit</td></tr>
            )}
            {produits.map((p) => (
              <tr key={p.id}>
                <td><code>{p.reference}</code></td>
                <td>{p.nom}</td>
                <td>{p.categorie_nom}</td>
                <td><strong>{p.quantite_stock}</strong></td>
                <td>{p.unite}</td>
                <td>{p.seuil_alerte}</td>
                <td>
                  {p.en_alerte
                    ? <span className="badge-alert">Alerte</span>
                    : <span className="badge-ok">OK</span>
                  }
                </td>
                <td>
                  <div className="actions">
                    <button className="btn-ghost" onClick={() => navigate(`/produit/${p.id}/edit`)}>
                      Modifier
                    </button>
                    <button className="btn-danger" onClick={() => handleDelete(p)}>
                      Supprimer
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
