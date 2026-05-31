import { useEffect, useState } from "react";
import { api } from "../api/client";

export default function Historique() {
  const [mouvements, setMouvements] = useState([]);
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filtres, setFiltres] = useState({ produit_id: "", type: "" });

  const load = (f = filtres) => {
    setLoading(true);
    api.getMouvements(f)
      .then(setMouvements)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    api.getProduits().then(setProduits).catch(() => {});
    load();
  }, []);

  const handleFiltre = (e) => {
    const next = { ...filtres, [e.target.name]: e.target.value };
    setFiltres(next);
    load(next);
  };

  const formatDate = (iso) =>
    new Date(iso).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });

  return (
    <div>
      <h1 className="page-title">Historique des mouvements</h1>
      <div className="card">
        <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
          <div className="form-group" style={{ flex: 1 }}>
            <label>Filtrer par produit</label>
            <select name="produit_id" value={filtres.produit_id} onChange={handleFiltre}>
              <option value="">Tous les produits</option>
              {produits.map((p) => (
                <option key={p.id} value={p.id}>{p.nom}</option>
              ))}
            </select>
          </div>
          <div className="form-group" style={{ flex: 1 }}>
            <label>Filtrer par type</label>
            <select name="type" value={filtres.type} onChange={handleFiltre}>
              <option value="">Tous les types</option>
              <option value="entrée">Entrée</option>
              <option value="sortie">Sortie</option>
            </select>
          </div>
        </div>
        {error && <div className="error-msg">{error}</div>}
        {loading ? <p>Chargement…</p> : (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Produit</th>
                <th>Type</th>
                <th>Quantité</th>
                <th>Motif</th>
              </tr>
            </thead>
            <tbody>
              {mouvements.length === 0 && (
                <tr><td colSpan={5} style={{ textAlign: "center", color: "#94a3b8" }}>Aucun mouvement</td></tr>
              )}
              {mouvements.map((m) => (
                <tr key={m.id}>
                  <td>{formatDate(m.date)}</td>
                  <td>{m.produit_nom}</td>
                  <td>
                    <span className={m.type === "entrée" ? "badge-ok" : "badge-alert"}>
                      {m.type}
                    </span>
                  </td>
                  <td>{m.quantite}</td>
                  <td>{m.motif || <span style={{ color: "#94a3b8" }}>—</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
