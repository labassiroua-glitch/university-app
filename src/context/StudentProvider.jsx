import { useState } from "react";
import { StudentContext } from "./StudentContext";
import { initialEtudiants } from "../data/student";
import rou from "../assets/7fayedh.jpeg";

export function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState(initialEtudiants);

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      img: nouvelEtudiant.img || rou,
      id: Date.now(),
    };
    setEtudiants((anciensEtudiants) => [...anciensEtudiants, etudiantAvecId]);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter((etudiant) => etudiant.id !== id)
    );
  }

  function modifierEtudiant(id) {
    const nouveauPrenom = prompt("Entrez le nouveau prénom de l'étudiant :");
    if (nouveauPrenom !== null && nouveauPrenom.trim() !== "") {
      setEtudiants((anciensEtudiants) =>
        anciensEtudiants.map((etudiant) =>
          etudiant.id === id
            ? { ...etudiant, prenom: nouveauPrenom.trim() }
            : etudiant
        )
      );
    }
  }

  return (
    <StudentContext.Provider
      value={{
        etudiants,
        setEtudiants,
        ajouterEtudiant,
        supprimerEtudiant,
        modifierEtudiant,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}