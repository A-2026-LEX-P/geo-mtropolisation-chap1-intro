import { MapPin, BedDouble, Maximize, Euro } from "lucide-react";

export default function PropertyCard({
  property,
  onSelect,
  selected
}) {
  return (
    <article className={`property-card ${selected ? "selected" : ""}`}>
      <div className="property-photo">
        {property.image ? (
          <img src={property.image} alt={`Logement ${property.city}`} />
        ) : (
          <div className="photo-placeholder">
            <span>🏠</span>
            <small>Photographie à documenter</small>
          </div>
        )}

        <span className="property-code">
          Logement {property.id}
        </span>
      </div>

      <div className="property-content">
        <span className="eyebrow">{property.type}</span>

        <h3>{property.city}</h3>

        <p className="muted">{property.address}</p>

        <div className="property-details">
          <span><Maximize size={16} /> {property.surface} m²</span>
          <span><BedDouble size={16} /> {property.bedrooms} ch.</span>
          <span><Euro size={16} /> {property.rent} €/mois</span>
        </div>

        <p>{property.description}</p>

        <button
          className="button button-primary full"
          onClick={() => onSelect(property)}
        >
          Découvrir le logement
        </button>
      </div>
    </article>
  );
}
