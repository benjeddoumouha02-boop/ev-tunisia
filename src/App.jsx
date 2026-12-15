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
    <div>
      <h1>EV Tunisia</h1>

      <Statistiques bornes={bornes} />

      <div className="controls">
        <input
          type="text"
          placeholder="Rechercher par nom ou ville..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <select value={filtre} onChange={(e) => setFiltre(e.target.value)}>
          <option value="toutes">Toutes</option>
          <option value="disponibles">Disponibles</option>
          <option value="occupees">Occupées</option>
        </select>
      </div>

      <p>{resultat.length} borne(s) trouvée(s)</p>

      <Fiche borne={selection} onFermer={() => setSelection(null)} />

      <Carte bornes={resultat} selection={selection} />

      <div className="grid">
        {resultat.map((b) => (
          <div
            key={b.id}
            className={b.disponible ? "card" : "card occupee"}
          >
            <h3>{b.nom}</h3>
            <span className={b.disponible ? "badge ok" : "badge ko"}>
              {b.disponible ? "Disponible" : "Occupée"}
            </span>
            <p>{b.ville}</p>
            <p>{b.puissance} kW - {b.connecteur}</p>
            <button onClick={() => setSelection(b)}>Voir détails</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;