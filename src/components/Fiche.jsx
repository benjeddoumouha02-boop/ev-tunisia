import { useEffect, useRef } from "react";

function Fiche({ borne, onFermer }) {
  const ref = useRef(null);

  useEffect(() => {
    if (borne && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [borne]);

  if (!borne) return null;

  return (
    <div className="fiche" ref={ref}>
      <h2>{borne.nom}</h2>
      <span className={borne.disponible ? "badge ok" : "badge ko"}>
        {borne.disponible ? "Disponible" : "Occupée"}
      </span>
      <p>Ville : {borne.ville}</p>
      <p>Adresse : {borne.adresse}</p>
      <p>Puissance : {borne.puissance} kW</p>
      <p>Connecteur : {borne.connecteur}</p>
      <p>Nombre de prises : {borne.nbPrises}</p>
      <p>Prix : {borne.prix} DT/kWh</p>
      <button onClick={onFermer}>Fermer</button>
    </div>
  );
}

export default Fiche;