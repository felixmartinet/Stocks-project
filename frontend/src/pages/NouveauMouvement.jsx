import { useEffect, useState } from "react";
import { api } from "../api/client";

const EMPTY = { produit_id: "", type: "entrée", quantite: 1, motif: "" };

export default function NouveauMouvement() {
  const [form, setForm] = useState(EMPTY);
  const [produits, setProduits] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    api.getProduits().then(setProduits).catch(() => {});
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "produit_id" || name === "quantite" ? Number(value) : value });
  };

  const produitSelectionne = produits.find((p) => p.id === form.produit_id);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    try {
      await api.createMouvement(form);
      const typeLabel = form.type === "entrée" ? "Entrée" : "Sortie";
      setSuccess(`${typeLabel} de ${form.quantite} enregistrée avec succès !`);
      setForm(EMPTY);
      api.getProduits().then(setProduits);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1 className="page-title">Nouveau mouvement de stock</h1>
      <div className="card" style={{ maxWidth: 500 }}>
        {error   && <div className="error-msg">{error}</div>}
        {success && <div className="success-msg">{success}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Produit *</label>
            <select name="produit_id" value={form.produit_id} onChange={handleChange} required>
              <option value="">-- Choisir un produit --</option>
              {produits.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nom} — stock : {p.quantite_stock} {p.unite}
                </option>
              ))}
            </select>
          </div>
          {produitSelectionne && (
            <div style={{ marginBottom: 12, fontSize: ".85rem", color: "#64748b" }}>
              Stock actuel : <strong>{produitSelectionne.quantite_stock}</strong> {produitSelectionne.unite}
            </div>
          )}
          <div className="form-group">
            <label>Type *</label>
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="entrée">Entrée</option>
              <option value="sortie">Sortie</option>
            </select>
          </div>
          <div className="form-group">
            <label>Quantité *</label>
            <input name="quantite" type="number" min={1} value={form.quantite} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Motif</label>
            <input name="motif" value={form.motif} onChange={handleChange} placeholder="Ex : réapprovisionnement, vente…" />
          </div>
          <button type="submit" className="btn-primary">Enregistrer le mouvement</button>
        </form>
      </div>
    </div>
  );
}
