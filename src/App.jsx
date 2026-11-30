import { useEffect, useMemo, useState } from "react";

import {
  Building2,
  Home,
  Map,
  Users,
  ClipboardList,
  Mail,
  ArrowLeft,
  CheckCircle,
  Copy,
  Search,
  X,
  ExternalLink
} from "lucide-react";

import { families } from "./data/families";
import { properties } from "./data/properties";
import { sources } from "./data/sources";

import PropertyCard from "./components/PropertyCard";
import MapView from "./components/MapView";

const sections = [
  { id: "mission", label: "Ma mission", icon: Users },
  { id: "catalogue", label: "Les logements", icon: Home },
  { id: "enquete", label: "Enquête géographique", icon: Map },
  { id: "comparateur", label: "Comparateur", icon: ClipboardList },
  { id: "courriel", label: "Mon courriel", icon: Mail }
];

function getAssignedFamily() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("client");

  return families.find((family) => family.id === id) || null;
}

function loadSavedWork(familyId) {
  try {
    return JSON.parse(
      localStorage.getItem(`agent-immo-${familyId}`)
    ) || {};
  } catch {
    return {};
  }
}

export default function App() {
  const [family, setFamily] = useState(getAssignedFamily);
  const [section, setSection] = useState("mission");
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [comparison, setComparison] = useState([]);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("Tous");
  const [recommendation, setRecommendation] = useState("");
  const [reasons, setReasons] = useState("");
  const [notes, setNotes] = useState("");

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!family) return;

    const data = loadSavedWork(family.id);

    setComparison(data.comparison || []);
    setRecommendation(data.recommendation || "");
    setReasons(data.reasons || "");
    setNotes(data.notes || "");
  }, [family]);

  useEffect(() => {
    if (!family) return;

    const data = {
      comparison,
      recommendation,
      reasons,
      notes,
      updatedAt: new Date().toISOString()
    };

    localStorage.setItem(
      `agent-immo-${family.id}`,
      JSON.stringify(data)
    );

    setSaved(true);
  }, [family, comparison, recommendation, reasons, notes]);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesSearch =
        `${property.city} ${property.address}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesType =
        filterType === "Tous" ||
        property.type === filterType;

      return matchesSearch && matchesType;
    });
  }, [search, filterType]);

  const addComparison = (id) => {
    setComparison((previous) => {
      if (previous.includes(id)) return previous;
      if (previous.length >= 3) return previous;
      return [...previous, id];
    });
  };

  const removeComparison = (id) => {
    setComparison((previous) =>
      previous.filter((item) => item !== id)
    );
  };

  const comparedProperties = properties.filter((property) =>
    comparison.includes(property.id)
  );

  const suitability = (property) => {
    if (!family) return false;

    const adequateBedrooms =
      property.bedrooms >= family.bedrooms;

    const adequateBudget =
      property.rent <= family.budget;

    const adequateHousehold =
      family.children === 0 ||
      property.bedrooms >= family.children + 1;

    return adequateBedrooms &&
      adequateBudget &&
      adequateHousehold;
  };

  const emailText = family
    ? `Objet : Recommandation immobilière dans la métropole parisienne

Bonjour ${family.name},

À la suite de notre recherche immobilière, nous avons étudié plusieurs logements dans la métropole parisienne.

Votre situation :
${family.composition}
Budget maximal : ${family.budget} € par mois.
Lieu(x) de travail : ${family.jobs.map((job) => job.workplace).join(" et ")}.

Notre logement recommandé :
${recommendation ? properties.find((p) => p.id === recommendation)?.city : "À compléter"}

Notre analyse :
${reasons}

Nous avons également pris en compte les transports, les équipements, les services et les contraintes de votre vie quotidienne.

Notre conclusion :
${notes}

Cordialement,
Votre équipe d'agents immobiliers`
    : "";

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(emailText);
      alert("Le courriel a été copié.");
    } catch {
      alert("La copie automatique n'a pas fonctionné. Sélectionnez le texte pour le copier.");
    }
  }

  if (!family) {
    return <LandingPage />;
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <Building2 size={28} />
          <div>
            <strong>AGENCE MÉTROPOLE</strong>
            <small>Mission géographique</small>
          </div>
        </div>

        <div className="topbar-right">
          <span className="client-tag">
            Mission : {family.name}
          </span>

          <span className="save-status">
            <CheckCircle size={15} />
            {saved ? "Sauvegardé" : "Enregistrement"}
          </span>
        </div>
      </header>

      <div className="workspace">
        <aside className="sidebar">
          <div className="sidebar-title">
            ESPACE DE TRAVAIL
          </div>

          {sections.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`nav-item ${section === item.id ? "active" : ""}`}
                onClick={() => {
                  setSection(item.id);
                  setSelectedProperty(null);
                }}
              >
                <Icon size={19} />
                {item.label}
              </button>
            );
          })}

          <div className="sidebar-bottom">
            <div className="mini-client">
              <img src={family.image} alt="" />
              <div>
                <strong>{family.name}</strong>
                <small>Votre client</small>
              </div>
            </div>
          </div>
        </aside>

        <main className="main-content">
          {section === "mission" && (
            <MissionPage family={family} />
          )}

          {section === "catalogue" && (
            <section>
              <PageHeading
                title="Le catalogue immobilier"
                subtitle="Étudiez les dix logements proposés par votre agence."
              />

              <div className="filters">
                <div className="search-field">
                  <Search size={18} />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Rechercher une commune..."
                  />
                </div>

                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                >
                  <option>Tous</option>
                  <option>Paris intra-muros</option>
                  <option>Petite couronne</option>
                  <option>Grande couronne</option>
                  <option>Commune semi-rurale</option>
                </select>
              </div>

              <div className="notice">
                Les loyers et caractéristiques sont des simulations
                pédagogiques, pas des annonces disponibles.
              </div>

              <div className="property-grid">
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    selected={comparison.includes(property.id)}
                    onSelect={setSelectedProperty}
                  />
                ))}
              </div>
            </section>
          )}

          {section === "enquete" && (
            <section>
              <PageHeading
                title="Enquête géographique"
                subtitle="Situez les logements et étudiez les ressources de la métropole."
              />

              <MapView
                properties={properties}
                onSelect={setSelectedProperty}
              />

              <h2 className="section-heading">
                Les ressources documentaires
              </h2>

              <div className="source-grid">
                {sources.map((source) => (
                  <a
                    key={source.name}
                    className="source-card"
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{source.category}</span>
                    <strong>{source.name}</strong>
                    <p>{source.description}</p>
                    <ExternalLink size={16} />
                  </a>
                ))}
              </div>

              <h2 className="section-heading">
                Les lieux de travail de votre client
              </h2>

              <div className="workplace-grid">
                {family.jobs.map((job) => (
                  <div className="workplace-card" key={job.person}>
                    <strong>{job.person}</strong>
                    <p>{job.profession}</p>
                    <span>{job.workplace}</span>
                    <a
                      href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(job.address)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Localiser
                    </a>
                  </div>
                ))}
              </div>
            </section>
          )}

          {section === "comparateur" && (
            <section>
              <PageHeading
                title="Comparer les logements"
                subtitle="Sélectionnez jusqu'à trois logements et confrontez-les aux besoins du client."
              />

              <div className="notice">
                Vous avez sélectionné {comparison.length} logement(s)
                sur 3 maximum.
              </div>

              <div className="comparison-pick">
                {properties.map((property) => (
                  <label key={property.id} className="comparison-option">
                    <input
                      type="checkbox"
                      checked={comparison.includes(property.id)}
                      disabled={
                        comparison.length >= 3 &&
                        !comparison.includes(property.id)
                      }
                      onChange={(e) =>
                        e.target.checked
                          ? addComparison(property.id)
                          : removeComparison(property.id)
                      }
                    />
                    <span>
                      <strong>{property.id} — {property.city}</strong>
                      <small>{property.rent} € · {property.surface} m²</small>
                    </span>
                  </label>
                ))}
              </div>

              {comparedProperties.length > 0 && (
                <div className="table-scroll">
                  <table className="comparison-table">
                    <thead>
                      <tr>
                        <th>Critère</th>
                        {comparedProperties.map((p) => (
                          <th key={p.id}>{p.city}</th>
                        ))}
                      </tr>
                    </thead>

                    <tbody>
                      <ComparisonRow
                        label="Loyer mensuel"
                        items={comparedProperties}
                        field="rent"
                        suffix=" €"
                      />
                      <ComparisonRow
                        label="Surface"
                        items={comparedProperties}
                        field="surface"
                        suffix=" m²"
                      />
                      <ComparisonRow
                        label="Chambres"
                        items={comparedProperties}
                        field="bedrooms"
                      />
                      <ComparisonRow
                        label="Type d'espace"
                        items={comparedProperties}
                        field="type"
                      />
                      <ComparisonRow
                        label="Adéquation au foyer"
                        items={comparedProperties}
                        render={(p) =>
                          suitability(p) ? "Adapté sur les critères renseignés" : "Inadapté"
                        }
                      />
                      <ComparisonRow
                        label="Transports"
                        items={comparedProperties}
                        render={(p) => p.transport.join(", ")}
                      />
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          {section === "courriel" && (
            <section>
              <PageHeading
                title="Votre recommandation"
                subtitle="Rédigez un courriel argumenté à destination de votre client."
              />

              <div className="editor-panel">
                <label>Logement recommandé</label>

                <select
                  value={recommendation}
                  onChange={(e) => setRecommendation(e.target.value)}
                >
                  <option value="">Choisir un logement</option>
                  {properties.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.id} — {p.city}
                    </option>
                  ))}
                </select>

                <label>Arguments géographiques</label>
                <textarea
                  value={reasons}
                  onChange={(e) => setReasons(e.target.value)}
                  placeholder="Expliquez les avantages et les limites du logement : localisation, transports, équipements, proximité du travail..."
                />

                <label>Conclusion et conseil à votre client</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Justifiez votre recommandation en tenant compte du budget et de la situation familiale ou professionnelle..."
                />

                <div className="email-preview">
                  <div className="email-preview-header">
                    <Mail size={18} />
                    <strong>Aperçu du courriel</strong>
                  </div>

                  <pre>{emailText}</pre>
                </div>

                <button
                  className="button button-primary full"
                  onClick={copyEmail}
                >
                  <Copy size={18} />
                  Copier le courriel final
                </button>
              </div>
            </section>
          )}
        </main>
      </div>

      {selectedProperty && (
        <PropertyModal
          property={selectedProperty}
          family={family}
          suitable={suitability(selectedProperty)}
          onClose={() => setSelectedProperty(null)}
          onCompare={() => {
            addComparison(selectedProperty.id);
            setSelectedProperty(null);
          }}
        />
      )}

      <footer className="footer">
        Activité pédagogique de géographie ·
        La métropolisation, un processus mondial différencié
      </footer>
    </div>
  );
}
