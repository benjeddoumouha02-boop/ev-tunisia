import { useState } from "react";
import bornes from "./data/bornes";
import Statistiques from "./components/Statistiques";
import Carte from "./components/Carte";
import Fiche from "./components/Fiche";

function App() {
  const [recherche, setRecherche] = useState("");
  const [filtre, setFiltre] = useState("toutes");
  const [selection, setSelection] = useState(null);

  const resultat = bornes
    .filter((b) =>
      (b.nom + " " + b.ville).toLowerCase().includes(recherche.toLowerCase())
    )
    .filter((b) => {
      if (filtre === "disponibles") return b.disponible;
      if (filtre === "occupees") return !b.disponible;
      return true;
    });

  return (
    <div style={{ padding: 20 }}>
      <h1>EV Tunisia</h1>

      <Statistiques bornes={bornes} />

      <input
        type="text"
        placeholder="Rechercher par nom ou ville..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        style={{ padding: 8, width: 300, marginRight: 10 }}
      />

      <select
        value={filtre}
        onChange={(e) => setFiltre(e.target.value)}
        style={{ padding: 8 }}
      >
        <option value="toutes">Toutes</option>
        <option value="disponibles">Disponibles</option>
        <option value="occupees">Occupées</option>
      </select>

      <p>{resultat.length} borne(s) trouvée(s)</p>

      <Fiche borne={selection} onFermer={() => setSelection(null)} />

      <Carte bornes={resultat} />

      {resultat.map((b) => (
        <div key={b.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <h3>{b.nom}</h3>
          <p>{b.ville} - {b.puissance} kW - {b.connecteur}</p>
          <p>{b.disponible ? "Disponible" : "Occupée"}</p>
          <button onClick={() => setSelection(b)} style={{ padding: 8 }}>
            Voir détails
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;