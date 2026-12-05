import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import "./DetailEtudiant.css";

function DetailEtudiant() {
  const { id } = useParams();
  const { etudiants } = useContext(StudentContext);

  const etudiant = etudiants.find((item) => item.id === Number(id));

  if (!etudiant) {
    return (
      <section className="detail-etudiant">
        <h2>Étudiant introuvable !</h2>
        <Link className="retour-link" to="/etudiants">
          Retour à la liste
        </Link>
      </section>
    );
  }

  return (
    <section className="detail-etudiant">
      <Link className="retour-link" to="/etudiants">
        Retour à la liste
      </Link>

      <h2>Détails de l&apos;étudiant</h2>
      {etudiant.img && (
        <img
          src={etudiant.img}
          alt={`${etudiant.prenom} ${etudiant.nom}`}
          width="150"
        />
      )}
      <p>
        <strong>Nom :</strong> {etudiant.nom}
      </p>
      <p>
        <strong>Prénom :</strong> {etudiant.prenom}
      </p>
      <p>
        <strong>Email :</strong> {etudiant.Email}
      </p>
      <p>
        <strong>Téléphone :</strong> {etudiant.Tel}
      </p>
      <p>
        <strong>Filière :</strong> {etudiant.filier}
      </p>
      <p>
        <strong>Année :</strong> {etudiant.annee}
      </p>
      <p>
        <strong>Groupe :</strong> {etudiant.groupe}
      </p>
      <p>
        <strong>Ville :</strong> {etudiant.ville}
      </p>
    </section>
  );
}

export default DetailEtudiant;