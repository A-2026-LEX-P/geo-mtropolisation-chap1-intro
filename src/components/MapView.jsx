import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from "react-leaflet";

import L from "leaflet";
import { useEffect } from "react";

function MapUpdater({ center }) {
  const map = useMap();

  useEffect(() => {
    if (center) {
      map.flyTo(center, 12);
    }
  }, [center, map]);

  return null;
}

const icon = new L.Icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

export default function MapView({
  properties,
  onSelect,
  center
}) {
  return (
    <div className="map-wrapper">
      <MapContainer
        center={[48.85, 2.35]}
        zoom={9}
        scrollWheelZoom={true}
        className="map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapUpdater center={center} />

        {properties.map((property) => (
          <Marker
            key={property.id}
            position={property.coordinates}
            icon={icon}
          >
            <Popup>
              <strong>{property.city}</strong>
              <br />
              {property.rent} € / mois
              <br />
              {property.surface} m²
              <br />
              <button onClick={() => onSelect(property)}>
                Voir le logement
              </button>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
