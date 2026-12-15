import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const icone = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

function Carte({ bornes }) {
  return (
    <MapContainer
      center={[34.2, 9.6]}
      zoom={7}
      style={{ height: 500, margin: 10, borderRadius: 8 }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {bornes.map((b) => (
        <Marker key={b.id} position={[b.latitude, b.longitude]} icon={icone}>
          <Popup>
            <b>{b.nom}</b>
            <br />
            {b.ville} - {b.puissance} kW - {b.connecteur}
            <br />
            {b.disponible ? "Disponible" : "Occupée"}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default Carte;