import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";

function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.flyTo(center, 12, { duration: 0.7 });
  }, [center, map]);
  return null;
}

function createPropertyIcon(code) {
  return L.divIcon({
    className: "property-map-marker-wrap",
    html: `<span class="property-map-marker">${code}</span>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -17]
  });
}

export default function MapView({ properties = [], onSelect, center = null }) {
  const locatedProperties = properties.filter(
    (property) => Array.isArray(property.coordinates) && property.coordinates.length === 2
  );

  return (
    <div className="map-wrapper" aria-label="Carte des dix logements">
      <MapContainer
        center={[48.85, 2.35]}
        zoom={9}
        scrollWheelZoom={false}
        className="map"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapUpdater center={center} />

        {locatedProperties.map((property) => (
          <Marker
            key={property.id}
            position={property.coordinates}
            icon={createPropertyIcon(property.id)}
          >
            <Popup>
              <div className="map-popup">
                <strong>Logement {property.id} · {property.city}</strong>
                <p>{property.rent} € / mois · {property.surface} m²</p>
                <button type="button" onClick={() => onSelect?.(property)}>
                  Ouvrir la fiche
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
