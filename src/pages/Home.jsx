import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home">
      <h2>Bienvenue à l&apos;ISIMA</h2>
      <p>Application de gestion des étudiants — GLSI 2.</p>
      <p>
        Consultez la liste des étudiants, ajoutez de nouveaux étudiants et
        affichez leurs détails.
      </p>
      <Link to="/etudiants">Voir la liste des étudiants</Link>
    </section>
  );
}

export default Home;