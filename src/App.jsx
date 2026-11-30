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
import { neighborhoodData } from "./data/neighborhoods";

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
  const [family] = useState(getAssignedFamily);
  const [section, setSection] = useState("mission");
  const [selectedProperty, setSelectedProperty] = useState(null);
  // Charger les données avant le premier enregistrement évite d'écraser
  // le travail déjà sauvegardé lors de la réouverture d'une mission.
  const [initialWork] = useState(() => family ? loadSavedWork(family.id) : {});
  const [comparison, setComparison] = useState(initialWork.comparison || []);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("Tous");
  const [recommendation, setRecommendation] = useState(initialWork.recommendation || "");
  const [reasons, setReasons] = useState(initialWork.reasons || "");
  const [notes, setNotes] = useState(initialWork.notes || "");
  const [saved, setSaved] = useState(Boolean(family));

  useEffect(() => {
    if (!family) return;

    const data = {
      comparison,
      recommendation,
      reasons,
      notes,
      updatedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(
        `agent-immo-${family.id}`,
        JSON.stringify(data)
      );
      setSaved(true);
    } catch (error) {
      console.error("Impossible d'enregistrer le travail localement :", error);
      setSaved(false);
    }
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

              <h2 className="section-heading">Les dossiers documentaires des quartiers</h2>
              <p className="muted">Les informations ci-dessous sont fournies dans l’application : population, équipements, services, transports, atouts et limites. Ouvrez un dossier pour étudier un territoire sans recherche documentaire supplémentaire.</p>
              <div className="district-dossier-grid">
                {properties.map((property) => (
                  <article className="district-dossier-card" key={property.id}>
                    <span className="eyebrow">DOSSIER {property.id}</span>
                    <h3>{neighborhoodData[property.id]?.title || property.city}</h3>
                    <p>{neighborhoodData[property.id]?.territory}</p>
                    <button className="button button-primary full" onClick={() => setSelectedProperty(property)}>
                      Consulter le dossier
                    </button>
                  </article>
                ))}
              </div>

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
                          suitability(p) ? "Critères de base respectés" : "Au moins un critère non respecté"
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
function LandingPage() {
  const [selected, setSelected] = useState("camille-julien");
  const [copied, setCopied] = useState(false);

  const link = `${window.location.origin}${window.location.pathname}?client=${selected}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      window.prompt("Copiez ce lien :", link);
    }
  }

  return (
    <div className="landing">
      <header className="landing-header">
        <Building2 size={30} />
        <span>AGENCE MÉTROPOLE</span>
      </header>

      <div className="landing-content">
        <span className="eyebrow">MISSION GÉOGRAPHIQUE</span>

        <h1>Agent immobilier : trouver sa place dans la métropole parisienne</h1>

        <p className="landing-intro">
          Votre agence recherche un logement adapté aux besoins
          de ses clients. À vous d'étudier les territoires,
          les mobilités et les inégalités socio-spatiales.
        </p>

        <div className="teacher-panel">
          <h2>Espace enseignant</h2>

          <p>
            Sélectionnez le client attribué à un groupe.
            Le lien généré ouvrira directement sa mission.
          </p>

          <div className="family-grid">
            {families.map((family) => (
              <button
                key={family.id}
                className={`family-option ${selected === family.id ? "active" : ""}`}
                onClick={() => {
                  setSelected(family.id);
                  setCopied(false);
                }}
              >
                <img src={family.image} alt="" />
                <strong>{family.name}</strong>
                <small>Budget : {family.budget} €</small>
              </button>
            ))}
          </div>

          <div className="generated-link">
            <label>Lien de la mission attribuée</label>
            <input readOnly value={link} />

            <button
              className="button button-primary full"
              onClick={copyLink}
            >
              <Copy size={17} />
              {copied ? "Lien copié" : "Copier le lien du groupe"}
            </button>
          </div>
        </div>

        <div className="landing-note">
          <strong>Fonctionnement :</strong> l'enseignant transmet
          le lien au groupe. Les élèves accèdent directement
          au profil qui leur a été attribué.
        </div>
      </div>
    </div>
  );
}

function PageHeading({ title, subtitle }) {
  return (
    <div className="page-heading">
      <span className="eyebrow">ESPACE DE TRAVAIL</span>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
}

function MissionPage({ family }) {
  return (
    <section>
      <PageHeading
        title={`Bienvenue, équipe immobilière !`}
        subtitle="Découvrez votre client et préparez votre mission."
      />

      <div className="mission-banner">
        <div>
          <span className="eyebrow">VOTRE CLIENT</span>
          <h2>{family.name}</h2>
          <p>{family.composition}</p>
        </div>

        <img src={family.image} alt={family.name} />
      </div>

      <div className="profile-grid">
        <div className="profile-stat">
          <span>Budget maximal</span>
          <strong>{family.budget} €</strong>
          <small>Par mois</small>
        </div>

        <div className="profile-stat">
          <span>Revenu mensuel</span>
          <strong>{family.income} €</strong>
          <small>Scénario fictif</small>
        </div>

        <div className="profile-stat">
          <span>Chambres souhaitées</span>
          <strong>{family.bedrooms}</strong>
          <small>Minimum recherché</small>
        </div>
      </div>

      <div className="content-card">
        <h2>Les lieux de travail</h2>

        {family.jobs.map((job) => (
          <div className="job-line" key={job.person}>
            <strong>{job.person}</strong>
            <span>{job.profession}</span>
            <span>{job.workplace}</span>
          </div>
        ))}
      </div>

      <div className="mission-columns">
        <div className="content-card">
          <h2>Les besoins scolaires</h2>
          {family.schoolNeeds.length ? (
            <ul>
              {family.schoolNeeds.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <p>Pas de besoin scolaire particulier.</p>
          )}
        </div>

        <div className="content-card">
          <h2>Loisirs et équipements</h2>
          <ul>
            {family.leisureNeeds.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="content-card">
        <h2>Contraintes de mobilité</h2>
        <ul>
          {family.mobility.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="content-card">
        <h2>Vos attentes</h2>
        <ul>
          {family.expectations.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="question-card">
        <span>VOTRE PROBLÉMATIQUE GÉOGRAPHIQUE</span>
        <h2>{family.question}</h2>
        <p>
          Fonction métropolitaine étudiée :
          <strong> {family.function}</strong>
        </p>
      </div>

      <div className="notice">
        <strong>Votre mission :</strong> trouver un logement
        réellement adapté à votre client, en prenant en compte
        son budget, sa vie quotidienne et ses déplacements.
        Un logement financièrement accessible mais inadapté
        à la composition du foyer ne constitue pas une bonne
        recommandation.
      </div>
    </section>
  );
}

function ComparisonRow({
  label,
  items,
  field,
  suffix = "",
  render
}) {
  return (
    <tr>
      <th>{label}</th>

      {items.map((item) => (
        <td key={item.id}>
          {render
            ? render(item)
            : `${item[field]}${suffix}`}
        </td>
      ))}
    </tr>
  );
}

function NeighbourhoodList({ title, items = [] }) {
  return (
    <div className="neighbourhood-list">
      <h4>{title}</h4>
      {items.length > 0 ? (
        <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
      ) : (
        <p className="data-to-investigate">Donnée à rechercher par les élèves à partir des ressources documentaires.</p>
      )}
    </div>
  );
}

function PropertyModal({
  property,
  family,
  suitable,
  onClose,
  onCompare
}) {
  const dossier = neighborhoodData[property.id] || {};
  const dossierList = (title, items) => (
    <section className="dossier-section">
      <h4>{title}</h4>
      {items?.length ? <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul> : <p className="muted">Information non précisée dans le dossier transmis.</p>}
    </section>
  );

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="property-modal">
        <div className="modal-header">
          <div>
            <span className="eyebrow">
              LOGEMENT {property.id}
            </span>
            <h2>{dossier.title || property.city}</h2>
          </div>

          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Fermer"
          >
            <X />
          </button>
        </div>

        <div className="modal-photo">
          {property.image ? (
            <img src={property.image} alt={property.city} />
          ) : (
            <div className="photo-placeholder">
              Photographie du logement à intégrer
            </div>
          )}
        </div>

        <div className="notice">
          Logement de simulation pédagogique.
          Le loyer et les caractéristiques ne constituent
          pas une annonce immobilière réelle.
        </div>

        <div className="property-details-grid">
          <div>
            <span>Loyer mensuel</span>
            <strong>{property.rent} €</strong>
          </div>
          <div>
            <span>Surface</span>
            <strong>{property.surface} m²</strong>
          </div>
          <div>
            <span>Chambres</span>
            <strong>{property.bedrooms}</strong>
          </div>
        </div>

        <h3>Localisation et paysage urbain</h3>
        <p>{property.address}</p>
        <p>{property.landscape}</p>
        {property.districtImage ? (
          <figure className="district-map-figure">
            <img src={property.districtImage} alt={`Carte de localisation de ${property.city}`} loading="lazy" />
            <figcaption>Carte de situation du quartier</figcaption>
          </figure>
        ) : (
          <p className="data-to-investigate">Carte de situation à intégrer dans le dossier documentaire.</p>
        )}

        <h3>Le quartier : paysage et repères</h3>
        <p>{dossier.landscape || property.landscape}</p>
        {dossier.perimeterNote && <div className="notice">{dossier.perimeterNote}</div>}

        <h3>Informations générales et immobilier</h3>
        {dossier.statistics?.length > 0 && (
          <div className="table-scroll">
            <table className="comparison-table">
              <tbody>
                {dossier.statistics.map(([label, value]) => (
                  <tr key={label}><th>{label}</th><td>{value}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {dossier.propertyMarket && <p>{dossier.propertyMarket}</p>}
        {dossier.sourceLabel && <p className="muted">Sources et périmètres : {dossier.sourceLabel}</p>}

        <h3>Équipements, services et vie quotidienne</h3>
        {dossierList("Écoles et établissements scolaires", dossier.schools)}
        {dossierList("Petite enfance", dossier.earlyChildhood)}
        {dossierList("Commerces et services", dossier.shopsServices)}
        {dossierList("Parcs et espaces verts", dossier.parks)}
        {dossierList("Sports", dossier.sports)}
        {dossierList("Culture et loisirs", dossier.culture)}

        <h3>Transports et accessibilité</h3>
        {dossierList("Principaux transports", dossier.transport || property.transport)}

        <h3>Les atouts du quartier</h3>
        {dossierList("Avantages", dossier.advantages)}

        <h3>Les limites et contraintes</h3>
        {dossierList("Limites", dossier.limits)}

        {dossier.conclusion && (
          <div className="dossier-conclusion">
            <h3>À retenir</h3>
            <p>{dossier.conclusion}</p>
          </div>
        )}

        <h3>Votre client : {family.name}</h3>

        <div className={suitable ? "fit-good" : "fit-warning"}>
          {suitable
            ? "Le logement respecte les critères minimaux de budget et de capacité renseignés."
            : "Ce logement ne respecte pas au moins un critère minimal. Il peut néanmoins servir à discuter des compromis possibles."}
        </div>

        <ul className="fit-checklist">
          <li className={property.rent <= family.budget ? "check-ok" : "check-no"}>
            Budget : {property.rent <= family.budget ? "respecté" : `dépassé de ${property.rent - family.budget} €`} (maximum {family.budget} €)
          </li>
          <li className={property.bedrooms >= family.bedrooms ? "check-ok" : "check-no"}>
            Chambres : {property.bedrooms} proposée(s), {family.bedrooms} souhaitée(s)
          </li>
          <li className={property.bedrooms >= Math.max(1, family.children + (family.children > 0 ? 1 : 0)) ? "check-ok" : "check-no"}>
            Capacité du foyer : {family.children > 0 ? "à examiner avec la composition familiale" : "logement d'une personne"}
          </li>
        </ul>

        <p className="muted">
          Cette première vérification ne remplace pas l'étude des trajets,
          des équipements et des besoins quotidiens. Une recommandation
          doit être argumentée, y compris lorsqu'aucun logement ne convient parfaitement.
        </p>

        {family.children > 0 && (
          <div className="family-needs-note">
            <strong>Pour la vie familiale :</strong>
            <p>Les équipements scolaires, la petite enfance, les parcs, les sports et les activités culturelles recensés dans ce dossier permettent d’évaluer le cadre de vie du foyer.</p>
          </div>
        )}

        <h3>Sources documentaires</h3>

        <div className="source-links">
          {[...(dossier.sources || []), ...(property.sources || [])].filter((url, index, list) => list.indexOf(url) === index).map((url) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={14} />
              {new URL(url).hostname}
            </a>
          ))}

          <a
            href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(property.address)}`}
            target="_blank"
            rel="noreferrer"
          >
            Localiser le quartier
          </a>

        </div>

        <button
          className="button button-primary full"
          onClick={onCompare}
        >
          Ajouter au comparateur
        </button>
      </div>
    </div>
  );
}
