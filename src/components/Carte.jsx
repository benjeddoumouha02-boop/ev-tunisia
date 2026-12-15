import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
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

function Deplacer({ borne, refs }) {
  const map = useMap();

  useEffect(() => {
    if (borne) {
      map.flyTo([borne.latitude, borne.longitude], 12, { duration: 1.5 });
      const marqueur = refs.current[borne.id];
      if (marqueur) {
        setTimeout(() => marqueur.openPopup(), 1600);
      }
    }
  }, [borne, map, refs]);

  return null;
}

function Carte({ bornes, selection }) {
  const refs = useRef({});

  return (
    <div className="carte-box">
      <MapContainer
        center={[34.2, 9.6]}
        zoom={7}
        style={{ height: 500 }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Deplacer borne={selection} refs={refs} />
        {bornes.map((b) => (
          <Marker
            key={b.id}
            position={[b.latitude, b.longitude]}
            icon={icone}
            ref={(el) => {
              refs.current[b.id] = el;
            }}
          >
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
    </div>
  );
}

export default Carte;