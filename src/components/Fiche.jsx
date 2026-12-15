function Fiche({ borne, onFermer }) {
  if (!borne) return null;

  return (
    <div
      style={{
        background: "#fff8e6",
        border: "2px solid #f0b429",
        borderRadius: 8,
        padding: 15,
        margin: 10,
      }}
    >
      <h2>{borne.nom}</h2>
      <p>Ville : {borne.ville}</p>
      <p>Adresse : {borne.adresse}</p>
      <p>Puissance : {borne.puissance} kW</p>
      <p>Connecteur : {borne.connecteur}</p>
      <p>Nombre de prises : {borne.nbPrises}</p>
      <p>Prix : {borne.prix} DT/kWh</p>
      <p>Statut : {borne.disponible ? "Disponible" : "Occupée"}</p>
      <button onClick={onFermer} style={{ padding: 8 }}>
        Fermer
      </button>
    </div>
  );
}

export default Fiche;