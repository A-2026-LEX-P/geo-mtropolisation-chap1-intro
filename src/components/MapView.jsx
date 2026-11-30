import { MapContainer, TileLayer, Marker, Popup, Polyline, Tooltip, LayersControl } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const workplaceLocations = {
  "camille-julien": [
    { coordinates: [48.8921, 2.2369], label: "La Défense" },
    { coordinates: [48.8566, 2.3522], label: "Collège à Paris (localisation indicative : centre de Paris, établissement non précisé)" }
  ],
  emilie: [{ coordinates: [48.8619, 2.3170], label: "Assemblée nationale" }],
  "thomas-mehdi": [
    { coordinates: [48.7130, 2.1600], label: "Plateau de Saclay (repère indicatif)" },
    { coordinates: [48.7265, 2.2609], label: "Massy" }
  ],
  lea: [{ coordinates: [49.0097, 2.5479], label: "Aéroport Paris-Charles-de-Gaulle" }],
  hugo: [{ coordinates: [48.8606, 2.3376], label: "Musée du Louvre" }]
};

// Tracés volontairement schématiques : ils visualisent les grands axes
// mentionnés dans les dossiers, sans prétendre reproduire les voies exactes.
const transportLines = [
  { name: "RER A — axe ouest", color: "#d94b45", positions: [[48.8921,2.2369],[48.8810,2.2930],[48.8755,2.3250],[48.8606,2.3376],[48.8460,2.3700],[48.8400,2.4300]] },
  { name: "RER B — axe nord-sud", color: "#4a70bd", positions: [[49.0097,2.5479],[48.8800,2.3550],[48.8610,2.3470],[48.8500,2.3440],[48.8000,2.3300],[48.7265,2.2609]] },
  { name: "RER C — axe Seine", color: "#d7a33b", positions: [[48.8420,2.3650],[48.8338,2.3760],[48.7877,2.3928],[48.7600,2.3500],[48.7265,2.2609]] },
  { name: "RER D — axe nord-sud-est", color: "#3d9b78", positions: [[48.9362,2.3574],[48.8800,2.3550],[48.8600,2.3700],[48.8200,2.3900]] },
  { name: "Métro 14 — axe nord-sud", color: "#9a6bc5", positions: [[48.9170,2.3540],[48.8800,2.3550],[48.8600,2.3470],[48.8290,2.3760],[48.7300,2.3650]] },
  { name: "Métro 13 — Saint-Denis / Paris", color: "#7b65a8", positions: [[48.9362,2.3574],[48.9100,2.3570],[48.8800,2.3550],[48.8600,2.3250]] },
  { name: "Métro 4 — axe nord-sud parisien", color: "#c35a83", positions: [[48.8800,2.3550],[48.8600,2.3470],[48.8508,2.3348],[48.8330,2.3300]] },
  { name: "Transilien L — axe ouest", color: "#9b6b42", positions: [[48.9065,2.2595],[48.8921,2.2369],[48.8800,2.1800],[49.0364,2.0761]] },
  { name: "Tramway T9 — sud-est", color: "#bb6597", positions: [[48.8330,2.3760],[48.8100,2.3850],[48.7877,2.3928],[48.7700,2.4000]] },
  { name: "Tramway T12 — Massy / Essonne", color: "#5d9c9b", positions: [[48.7265,2.2609],[48.7000,2.3000],[48.6800,2.3500]] },
  { name: "Tramway T1 — nord de la métropole", color: "#8a9b45", positions: [[48.9362,2.3574],[48.9500,2.3300],[48.9600,2.3000]] },
  { name: "Métro 6 — rive gauche", color: "#5c8c75", positions: [[48.8338,2.3760],[48.8420,2.3650],[48.8508,2.3348],[48.8640,2.2900]] },
  { name: "RER B — branche Massy", color: "#4a70bd", positions: [[48.8000,2.3300],[48.7600,2.2900],[48.7265,2.2609]] }
];

function districtIcon(code) {
  return L.divIcon({ className: "property-map-marker-wrap", html: `<span class="property-map-marker">${code}</span>`, iconSize: [34,34], iconAnchor: [17,17] });
}
function workplaceIcon() {
  return L.divIcon({ className: "workplace-map-marker-wrap", html: '<span class="workplace-map-marker">★</span>', iconSize: [30,30], iconAnchor: [15,15] });
}

export default function MapView({ districts = [], families = [] }) {
  const workplaces = families.flatMap((family) => (family.jobs || []).map((job, index) => {
    const location = workplaceLocations[family.id]?.[index];
    return location ? { ...location, person: job.person, family: family.name, profession: job.profession, key: `${family.id}-${index}` } : null;
  }).filter(Boolean));
  const locatedDistricts = districts.filter((district) => Array.isArray(district.coordinates) && district.coordinates.length === 2);

  return <div className="map-wrapper" aria-label="Carte des quartiers, des lieux de travail et des réseaux de transport">
    <MapContainer center={[48.855, 2.36]} zoom={8} scrollWheelZoom={true} className="map">
      <LayersControl position="topright">
        <LayersControl.BaseLayer checked name="Plan de ville (Esri)">
          <TileLayer
            attribution='Tiles &copy; Esri — Sources: Esri, HERE, Garmin, OpenStreetMap contributors'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
            maxZoom={19}
          />
        </LayersControl.BaseLayer>
        <LayersControl.BaseLayer name="Fond clair (CARTO)">
          <TileLayer
            attribution='&copy; OpenStreetMap contributors · &copy; CARTO'
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            subdomains="abcd"
            maxZoom={19}
          />
        </LayersControl.BaseLayer>
      </LayersControl>
      {transportLines.map((line) => <Polyline key={line.name} positions={line.positions} pathOptions={{ color: line.color, weight: 4, opacity: 0.72, dashArray: "7 5" }}><Tooltip sticky>{line.name} · tracé schématique</Tooltip></Polyline>)}
      {locatedDistricts.map((district) => <Marker key={`district-${district.id}`} position={district.coordinates} icon={districtIcon(district.id)}><Popup><strong>Quartier {district.id} — {district.city}</strong><br/>{district.address}</Popup></Marker>)}
      {workplaces.map((place) => <Marker key={place.key} position={place.coordinates} icon={workplaceIcon()}><Popup><strong>{place.label}</strong><br/>{place.person} — {place.profession}<br/><small>Client : {place.family}</small></Popup></Marker>)}
    </MapContainer>
  </div>;
}
