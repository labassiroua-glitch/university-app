import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import "./App.css";
import { StudentProvider } from "./context/StudentProvider";
import Home from "./pages/Home";
import Etudiants from "./pages/Etudiants";
import DetailEtudiant from "./pages/DetailEtudiant";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <div className="page-container">
          {/* En-tête avec titre et sous-titre */}
          <header className="page-header">
            <h1>Liste des étudiants</h1>
            <p className="subtitle">GLSI 2 - Année universitaire 2026-2027</p>
          </header>

          {/* Barre de navigation bleue */}
          <nav className="navbar">
            <NavLink to="/" end>
              Accueil
            </NavLink>
            <NavLink to="/etudiants">Étudiants</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>

          {/* Définition des routes */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/etudiants" element={<Etudiants />} />
            <Route path="/etudiants/:id" element={<DetailEtudiant />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
    </StudentProvider>
  );
}

export default App;