import { useState } from "react";
import { api } from "../api/client";

export default function NouvelleCategorie() {
  const [form, setForm] = useState({ nom: "", description: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    try {
      await api.createCategorie(form);
      setSuccess("Catégorie créée avec succès !");
      setForm({ nom: "", description: "" });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1 className="page-title">Nouvelle catégorie</h1>
      <div className="card" style={{ maxWidth: 500 }}>
        {error   && <div className="error-msg">{error}</div>}
        {success && <div className="success-msg">{success}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nom *</label>
            <input name="nom" value={form.nom} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={3} />
          </div>
          <button type="submit" className="btn-primary">Créer la catégorie</button>
        </form>
      </div>
    </div>
  );
}
