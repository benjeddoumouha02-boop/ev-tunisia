function Statistiques({ bornes }) {
  const total = bornes.length;

  const disponibles = bornes.reduce(
    (acc, b) => (b.disponible ? acc + 1 : acc),
    0
  );

  const puissanceMoyenne =
    total === 0
      ? 0
      : bornes.reduce((acc, b) => acc + b.puissance, 0) / total;

  const parVille = bornes.reduce((acc, b) => {
    acc[b.ville] = (acc[b.ville] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="stats">
      <h2>Statistiques du réseau</h2>

      <div className="stats-grid">
        <div className="stat-box">
          <strong>{total}</strong>
          Total des bornes
        </div>
        <div className="stat-box">
          <strong>{disponibles}</strong>
          Disponibles
        </div>
        <div className="stat-box">
          <strong>{total - disponibles}</strong>
          Occupées
        </div>
        <div className="stat-box">
          <strong>{puissanceMoyenne.toFixed(1)} kW</strong>
          Puissance moyenne
        </div>
      </div>

      <h3>Bornes par ville</h3>
      <div className="villes">
        {Object.entries(parVille).map(([ville, nb]) => (
          <span key={ville} className="ville-tag">
            {ville} : {nb}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Statistiques;