import { Routes, Route, NavLink } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Alertes from "./pages/Alertes";
import NouveauProduit from "./pages/NouveauProduit";
import EditProduit from "./pages/EditProduit";
import NouvelleCategorie from "./pages/NouvelleCategorie";
import NouveauMouvement from "./pages/NouveauMouvement";
import Historique from "./pages/Historique";
import "./App.css";

export default function App() {
  return (
    <div className="layout">
      <nav className="sidebar">
        <div className="sidebar-title">Stock Manager</div>
        <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Tableau de bord
        </NavLink>
        <NavLink to="/alertes" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Alertes
        </NavLink>
        <NavLink to="/mouvement/nouveau" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Nouveau mouvement
        </NavLink>
        <NavLink to="/produit/nouveau" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Ajouter un produit
        </NavLink>
        <NavLink to="/categorie/nouvelle" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Ajouter une catégorie
        </NavLink>
        <NavLink to="/historique" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Historique
        </NavLink>
      </nav>
      <main className="content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/alertes" element={<Alertes />} />
          <Route path="/produit/nouveau" element={<NouveauProduit />} />
          <Route path="/produit/:id/edit" element={<EditProduit />} />
          <Route path="/categorie/nouvelle" element={<NouvelleCategorie />} />
          <Route path="/mouvement/nouveau" element={<NouveauMouvement />} />
          <Route path="/historique" element={<Historique />} />
        </Routes>
      </main>
    </div>
  );
}
