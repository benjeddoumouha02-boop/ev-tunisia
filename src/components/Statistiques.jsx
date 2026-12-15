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
    <div style={{ background: "#f0f4ff", padding: 15, margin: 10, borderRadius: 8 }}>
      <h2>Statistiques</h2>
      <p>Total des bornes : {total}</p>
      <p>Bornes disponibles : {disponibles}</p>
      <p>Bornes occupées : {total - disponibles}</p>
      <p>Puissance moyenne : {puissanceMoyenne.toFixed(1)} kW</p>
      <h3>Bornes par ville</h3>
      {Object.entries(parVille).map(([ville, nb]) => (
        <p key={ville}>{ville} : {nb}</p>
      ))}
    </div>
  );
}

export default Statistiques;