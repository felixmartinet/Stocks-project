import { useEffect, useState } from "react";
import { api } from "../api/client";

const EMPTY = { nom: "", reference: "", description: "", categorie_id: "", seuil_alerte: 0, unite: "unité" };

export default function NouveauProduit() {
  const [form, setForm] = useState(EMPTY);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    api.getCategories().then(setCategories).catch(() => {});
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "seuil_alerte" || name === "categorie_id" ? Number(value) : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    try {
      await api.createProduit(form);
      setSuccess("Produit créé avec succès !");
      setForm(EMPTY);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1 className="page-title">Nouveau produit</h1>
      <div className="card" style={{ maxWidth: 600 }}>
        {error   && <div className="error-msg">{error}</div>}
        {success && <div className="success-msg">{success}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Nom *</label>
              <input name="nom" value={form.nom} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Référence *</label>
              <input name="reference" value={form.reference} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={2} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Catégorie *</label>
              <select name="categorie_id" value={form.categorie_id} onChange={handleChange} required>
                <option value="">-- Choisir --</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.nom}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Unité</label>
              <input name="unite" value={form.unite} onChange={handleChange} />
            </div>
          </div>
          <div className="form-group">
            <label>Seuil d'alerte</label>
            <input name="seuil_alerte" type="number" min={0} value={form.seuil_alerte} onChange={handleChange} />
          </div>
          <button type="submit" className="btn-primary">Créer le produit</button>
        </form>
      </div>
    </div>
  );
}
