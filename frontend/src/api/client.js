const BASE = import.meta.env.VITE_API_URL || "http://localhost:5001";

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Erreur ${res.status}`);
  return data;
}

export const api = {
  // Catégories
  getCategories: () => request("/categories"),
  createCategorie: (body) => request("/categories", { method: "POST", body: JSON.stringify(body) }),

  // Produits
  getProduits: () => request("/produits"),
  getProduit: (id) => request(`/produits/${id}`),
  createProduit: (body) => request("/produits", { method: "POST", body: JSON.stringify(body) }),
  updateProduit: (id, body) => request(`/produits/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  deleteProduit: (id) => request(`/produits/${id}`, { method: "DELETE" }),
  getAlertes: () => request("/produits/alertes"),

  // Mouvements
  getMouvements: (params = {}) => {
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v))
    ).toString();
    return request(`/mouvements${qs ? "?" + qs : ""}`);
  },
  createMouvement: (body) => request("/mouvements", { method: "POST", body: JSON.stringify(body) }),
};
