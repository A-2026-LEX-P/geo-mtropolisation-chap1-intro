import { BedDouble, MapPin, Maximize, Euro, PlusCircle } from "lucide-react";

export default function PropertyCard({ property, onSelect, selected }) {
  return (
    <article className={`property-card ${selected ? "selected" : ""}`}>
      <div className="property-photo">
        {property.image ? (
          <img src={property.image} alt={`Paysage du quartier : ${property.city}`} loading="lazy" />
        ) : (
          <div className="photo-placeholder">
            <span aria-hidden="true">🏠</span>
            <small>Photographie du quartier à intégrer</small>
          </div>
        )}
        <span className="property-code">Logement {property.id}</span>
      </div>

      <div className="property-content">
        <span className="eyebrow">{property.type}</span>
        <h3>{property.city}</h3>
        <p className="muted"><MapPin size={14} /> {property.address}</p>

        <div className="property-details">
          <span><Maximize size={16} /> {property.surface} m²</span>
          <span><BedDouble size={16} /> {property.bedrooms} ch.</span>
          <span><Euro size={16} /> {property.rent} €/mois</span>
        </div>

        <p>{property.description}</p>
        <div className="property-card-actions">
          <button className="button button-primary full" onClick={() => onSelect(property)}>
            Découvrir la fiche
          </button>
          {selected && <span className="selected-note"><PlusCircle size={15} /> Dans le comparateur</span>}
        </div>
      </div>
    </article>
  );
}
