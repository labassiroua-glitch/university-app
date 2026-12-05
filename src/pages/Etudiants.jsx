import { useState, useContext } from "react";
import { StudentContext } from "../context/StudentContext";
import StudentCard from "../components/StudentCard.jsx";
import StudentForm from "../components/StudentForm.jsx";
import "./Etudiants.css";

function Etudiants() {
  const { etudiants, ajouterEtudiant, supprimerEtudiant, modifierEtudiant } =
    useContext(StudentContext);

  const [recherche, setRecherche] = useState("");

  const etudiantsFiltres = etudiants.filter((etudiant) => {
    const terme = recherche.toLowerCase();
    return (
      etudiant.nom.toLowerCase().includes(terme) ||
      etudiant.prenom.toLowerCase().includes(terme) ||
      etudiant.filier.toLowerCase().includes(terme)
    );
  });

  return (
    <div>
      {/* Formulaire d'ajout d'étudiant */}
      <StudentForm onAjouterEtudiant={ajouterEtudiant} />

      {/* Actions : Barre de recherche */}
      <div className="actions" style={{ textAlign: "center", margin: "20px 0" }}>
        <input
          type="text"
          placeholder="Rechercher par nom, prénom ou filière..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          style={{
            padding: "8px 12px",
            width: "300px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
      </div>

      {/* Grille des cartes d'étudiants */}
      <main className="content">
        <section className="student-grid" aria-label="Liste des étudiants">
          {etudiantsFiltres.map((etudiant) => (
            <StudentCard
              key={etudiant.id}
              id={etudiant.id}
              name={etudiant.nom}
              prenom={etudiant.prenom}
              Email={etudiant.Email}
              Tel={etudiant.Tel}
              filier={etudiant.filier}
              annee={etudiant.annee}
              groupe={etudiant.groupe}
              ville={etudiant.ville}
              img={etudiant.img}
              onSupprimer={supprimerEtudiant}
              onModifier={modifierEtudiant}
            />
          ))}
        </section>
      </main>
    </div>
  );
}

export default Etudiants;