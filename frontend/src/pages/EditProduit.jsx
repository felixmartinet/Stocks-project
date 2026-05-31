import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api/client";

export default function EditProduit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    Promise.all([api.getProduit(id), api.getCategories()])
      .then(([p, cats]) => {
        setForm({
          nom: p.nom,
          reference: p.reference,
          description: p.description,
          categorie_id: p.categorie_id,
          seuil_alerte: p.seuil_alerte,
          unite: p.unite,
        });
        setCategories(cats);
      })
      .catch((e) => setError(e.message));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "seuil_alerte" || name === "categorie_id" ? Number(value) : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    try {
      await api.updateProduit(id, form);
      setSuccess("Produit mis à jour !");
    } catch (err) {
      setError(err.message);
    }
  };

  if (!form) return <p>{error || "Chargement…"}</p>;

  return (
    <div>
      <h1 className="page-title">Modifier le produit</h1>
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
                {categories.map((c) => <option key={c.id} value={c.id}>{c.nom}</option>)}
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
          <div className="actions">
            <button type="submit" className="btn-primary">Enregistrer</button>
            <button type="button" className="btn-ghost" onClick={() => navigate("/")}>Annuler</button>
          </div>
        </form>
      </div>
    </div>
  );
}
