import { useEffect, useMemo, useState } from "react";
import {
  Building2, Users, Map, ClipboardList, Mail, CheckCircle, Copy,
  ExternalLink, X, Search, Image as ImageIcon, MapPin
} from "lucide-react";
import { families } from "./data/families";
import { districts } from "./data/districts";
import { sources } from "./data/sources";
import { neighborhoodData } from "./data/neighborhoods";
import MapView from "./components/MapView";

const sections = [
  { id: "mission", label: "Ma mission", icon: Users },
  { id: "quartiers", label: "Les quartiers", icon: Building2 },
  { id: "enquete", label: "Enquête géographique", icon: Map },
  { id: "comparateur", label: "Comparateur", icon: ClipboardList },
  { id: "courriel", label: "Ma recommandation", icon: Mail }
];

const priceLabels = {
  A: "14 496 €/m²",
  B: "6 543 €/m²",
  C: "2 986 €/m²",
  D: "5 655 €/m² (estimation) · 4 770 €/m² (prix médian mentionné)",
  E: "3 859 €/m² (appartements)",
  F: "Non précisé dans le dossier",
  G: "Non précisé dans le dossier",
  H: "8 640 €/m² (médiane du 13e arrondissement)",
  I: "3 655 €/m² (appartements)",
  J: "Non précisé dans le dossier"
};

function getAssignedFamily() {
  const id = new URLSearchParams(window.location.search).get("client");
  return families.find((family) => family.id === id) || null;
}

function loadSavedWork(familyId) {
  try { return JSON.parse(localStorage.getItem(`agent-immo-${familyId}`)) || {}; }
  catch { return {}; }
}

export default function App() {
  const [family] = useState(getAssignedFamily);
  const [section, setSection] = useState("mission");
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [initialWork] = useState(() => family ? loadSavedWork(family.id) : {});
  const [comparison, setComparison] = useState(initialWork.comparison || []);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("Tous");
  const [recommendation, setRecommendation] = useState(initialWork.recommendation || "");
  const [reasons, setReasons] = useState(initialWork.reasons || "");
  const [notes, setNotes] = useState(initialWork.notes || "");
  const [agencyName, setAgencyName] = useState(initialWork.agencyName || "");
  const [saved, setSaved] = useState(Boolean(family));

  useEffect(() => {
    if (!family) return;
    try {
      localStorage.setItem(`agent-immo-${family.id}`, JSON.stringify({
        comparison, recommendation, reasons, notes, agencyName,
        updatedAt: new Date().toISOString()
      }));
      setSaved(true);
    } catch (error) {
      console.error("Impossible d'enregistrer le travail localement :", error);
      setSaved(false);
    }
  }, [family, comparison, recommendation, reasons, notes, agencyName]);

  const filteredDistricts = useMemo(() => districts.filter((district) => {
    const matchesSearch = `${district.city} ${district.address}`.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === "Tous" || district.type === filterType;
    return matchesSearch && matchesType;
  }), [search, filterType]);

  const addComparison = (id) => setComparison((old) => old.includes(id) || old.length >= 3 ? old : [...old, id]);
  const removeComparison = (id) => setComparison((old) => old.filter((item) => item !== id));
  const comparedDistricts = districts.filter((district) => comparison.includes(district.id));
  const chosenDistrict = districts.find((district) => district.id === recommendation);

  const emailText = family ? `Objet : Notre recommandation pour votre installation dans la métropole parisienne\n\nBonjour ${family.name},\n\nÀ la suite de l’étude de votre situation et des différents quartiers de la métropole parisienne, notre agence ${agencyName.trim() || "[nom de votre agence]"} vous présente sa recommandation.\n\nLe quartier que nous vous conseillons : ${chosenDistrict ? `${chosenDistrict.city} — ${neighborhoodData[chosenDistrict.id]?.title || chosenDistrict.address}` : "[quartier à préciser]"}.\n\nPourquoi ce choix ?\n${reasons || "[Développez ici vos arguments en vous appuyant sur les informations du dossier de quartier.]"}\n\nNotre conseil :\n${notes || "[Présentez votre conclusion et les éventuels compromis à envisager.]"}\n\nNous espérons que cette proposition répondra au mieux à vos attentes et restons à votre disposition.\n\nCordialement,\n${agencyName.trim() || "[Nom de votre agence immobilière]"}` : "";

  async function copyEmail() {
    try { await navigator.clipboard.writeText(emailText); alert("Le courriel a été copié."); }
    catch { alert("La copie automatique n'a pas fonctionné. Sélectionnez le texte pour le copier."); }
  }

  if (!family) return <LandingPage />;

  return <div className="app-shell">
    <header className="topbar">
      <div className="brand"><Building2 size={28}/><div><strong>AGENCE MÉTROPOLE</strong><small>Mission géographique</small></div></div>
      <div className="topbar-right"><span className="client-tag">Mission : {family.name}</span><span className="save-status"><CheckCircle size={15}/>{saved ? "Sauvegardé" : "Enregistrement"}</span></div>
    </header>

    <div className="workspace">
      <aside className="sidebar">
        <div className="sidebar-title">ESPACE DE TRAVAIL</div>
        {sections.map((item) => { const Icon = item.icon; return <button key={item.id} className={`nav-item ${section === item.id ? "active" : ""}`} onClick={() => { setSection(item.id); setSelectedDistrict(null); }}><Icon size={19}/>{item.label}</button>; })}
        <div className="sidebar-bottom"><div className="mini-client"><img src={family.image} alt={family.name} onError={(e) => { e.currentTarget.style.display = "none"; }}/><div><strong>{family.name}</strong><small>Votre client</small></div></div></div>
      </aside>

      <main className="main-content">
        {section === "mission" && <MissionPage family={family}/>}

        {section === "quartiers" && <section>
          <PageHeading title="Les quartiers de la métropole" subtitle="Votre mission consiste à conseiller un territoire, et non à choisir un logement précis."/>
          <div className="filters"><div className="search-field"><Search size={18}/><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher un quartier ou une commune…"/></div><select value={filterType} onChange={(e) => setFilterType(e.target.value)}><option>Tous</option><option>Paris intra-muros</option><option>Petite couronne</option><option>Grande couronne</option><option>Commune semi-rurale</option></select></div>
          <div className="notice">Les dossiers présentent les caractéristiques des territoires. Les prix au mètre carré sont des repères immobiliers et non des loyers.</div>
          <div className="property-grid">{filteredDistricts.map((district) => <article className="district-dossier-card district-card-expanded" key={district.id}>
            <div className="district-card-photo">{district.image ? <img src={district.image} alt={`Paysage urbain de ${district.city}`} loading="lazy"/> : <div className="photo-placeholder"><ImageIcon/>Photographie non disponible</div>}</div>
            <span className="eyebrow">QUARTIER {district.id}</span><h3>{neighborhoodData[district.id]?.title || district.city}</h3><p>{district.type} · {district.address}</p><strong className="district-price">{priceLabels[district.id]}</strong>
            <button className="button button-primary full" onClick={() => setSelectedDistrict(district)}>Ouvrir le dossier du quartier</button>
          </article>)}</div>
        </section>}

        {section === "enquete" && <section>
          <PageHeading title="Enquête géographique" subtitle="Repérez les quartiers, les principaux réseaux de transport et les lieux de travail des cinq clients."/>
          <MapView districts={districts} families={families}/>
          <p className="muted map-note">La carte propose un repérage à l’échelle métropolitaine. Les lignes de transport sont schématiques : elles visualisent les principaux axes cités dans les dossiers, sans représenter des tracés exacts. Certains lieux de travail sont positionnés de façon indicative lorsque l’adresse précise n’est pas connue.</p>
          <div className="map-legend"><span><i className="legend-dot district-dot"/> Quartiers étudiés (A à J)</span><span><i className="legend-dot job-dot"/> Lieux de travail des clients</span><span><i className="legend-line"/> Réseaux de transport (tracés simplifiés)</span></div>
          <h2 className="section-heading">Les dossiers documentaires des quartiers</h2><p className="muted">Toutes les informations nécessaires à l’étude sont fournies dans ces dossiers : paysages, population, équipements, services, transports, atouts, limites et données immobilières.</p>
          <div className="district-dossier-grid">{districts.map((district) => <article className="district-dossier-card" key={district.id}><span className="eyebrow">DOSSIER {district.id}</span><h3>{neighborhoodData[district.id]?.title || district.city}</h3><p>{neighborhoodData[district.id]?.territory}</p><button className="button button-primary full" onClick={() => setSelectedDistrict(district)}>Consulter le dossier</button></article>)}</div>
          <h2 className="section-heading">Les lieux de travail des clients</h2><div className="workplace-grid">{families.map((personFamily) => <div className="workplace-card" key={personFamily.id}><strong>{personFamily.name}</strong>{personFamily.jobs.map((job) => <p key={`${personFamily.id}-${job.person}`}><b>{job.person}</b> · {job.profession}<br/><span>{job.workplace}</span></p>)}</div>)}</div>
          <h2 className="section-heading">Les ressources documentaires</h2><div className="source-grid">{sources.map((source) => <a key={source.name} className="source-card" href={source.url} target="_blank" rel="noreferrer"><span>{source.category}</span><strong>{source.name}</strong><p>{source.description}</p><ExternalLink size={16}/></a>)}</div>
        </section>}

        {section === "comparateur" && <section>
          <PageHeading title="Comparer les quartiers" subtitle="Sélectionnez jusqu’à trois territoires et confrontez leurs caractéristiques aux besoins de votre client."/>
          <div className="notice">Vous avez sélectionné {comparison.length} quartier(s) sur 3 maximum. À vous d’interpréter les informations et de construire votre propre conclusion.</div>
          <div className="comparison-pick">{districts.map((district) => <label key={district.id} className="comparison-option"><input type="checkbox" checked={comparison.includes(district.id)} disabled={comparison.length >= 3 && !comparison.includes(district.id)} onChange={(e) => e.target.checked ? addComparison(district.id) : removeComparison(district.id)}/><span><strong>{district.id} — {district.city}</strong><small>{priceLabels[district.id]}</small></span></label>)}</div>
          {comparedDistricts.length > 0 && <div className="table-scroll"><table className="comparison-table"><thead><tr><th>Critères de comparaison</th>{comparedDistricts.map((d) => <th key={d.id}>{d.city}</th>)}</tr></thead><tbody>
            <ComparisonRow label="Type d’espace" items={comparedDistricts} render={(d) => d.type}/>
            <ComparisonRow label="Population / densité" items={comparedDistricts} render={(d) => (neighborhoodData[d.id]?.statistics || []).filter(([k]) => /population|densité/i.test(k)).map(([k,v]) => `${k} : ${v}`).join(" · ") || "Non précisé"}/>
            <ComparisonRow label="Prix immobilier au m²" items={comparedDistricts} render={(d) => priceLabels[d.id]}/>
            <ComparisonRow label="Transports collectifs" items={comparedDistricts} render={(d) => (neighborhoodData[d.id]?.transport || d.transport || []).join(", ")}/>
            <ComparisonRow label="Écoles et formation" items={comparedDistricts} render={(d) => (neighborhoodData[d.id]?.schools || []).slice(0,4).join(" · ")}/>
            <ComparisonRow label="Commerces et services" items={comparedDistricts} render={(d) => (neighborhoodData[d.id]?.shopsServices || []).slice(0,3).join(" · ")}/>
            <ComparisonRow label="Espaces verts et loisirs" items={comparedDistricts} render={(d) => [...(neighborhoodData[d.id]?.parks || []), ...(neighborhoodData[d.id]?.sports || [])].slice(0,4).join(" · ")}/>
            <ComparisonRow label="Offre culturelle" items={comparedDistricts} render={(d) => (neighborhoodData[d.id]?.culture || []).slice(0,4).join(" · ")}/>
            <ComparisonRow label="Atouts du quartier" items={comparedDistricts} render={(d) => (neighborhoodData[d.id]?.advantages || []).slice(0,3).join(" · ")}/>
            <ComparisonRow label="Limites / contraintes" items={comparedDistricts} render={(d) => (neighborhoodData[d.id]?.limits || []).slice(0,3).join(" · ")}/>
          </tbody></table></div>}
        </section>}

        {section === "courriel" && <section>
          <PageHeading title="Votre recommandation" subtitle="Rédigez un courriel professionnel pour conseiller un quartier à votre client."/>
          <div className="notice email-instructions"><strong>Un modèle à suivre, pas un texte à recopier.</strong><p>Le courriel ci-dessous est une proposition de structure. Complétez-le avec vos propres formulations et surtout avec une argumentation précise, appuyée sur les informations des dossiers de quartiers.</p><p>Servez-vous des photographies et des paysages urbains pour décrire le cadre de vie et donner à votre client une représentation concrète du territoire. Expliquez en quoi les équipements, les transports, les prix immobiliers et les caractéristiques du quartier répondent à ses besoins. Vous pouvez aussi présenter les limites et les compromis de votre recommandation.</p><p>Commencez par inventer un nom original pour votre agence immobilière : il apparaîtra dans votre signature.</p></div>
          <div className="editor-panel">
            <label>Nom de votre agence immobilière (à inventer)</label><input value={agencyName} onChange={(e) => setAgencyName(e.target.value)} placeholder="Ex. : Les Clés du Grand Paris"/>
            <label>Quartier recommandé</label><select value={recommendation} onChange={(e) => setRecommendation(e.target.value)}><option value="">Choisir un quartier</option>{districts.map((d) => <option key={d.id} value={d.id}>{d.id} — {neighborhoodData[d.id]?.title || d.city}</option>)}</select>
            <label>Vos arguments géographiques</label><textarea value={reasons} onChange={(e) => setReasons(e.target.value)} placeholder="Appuyez votre proposition sur des informations précises du dossier : localisation, paysages, transports, équipements, services, prix au mètre carré, atouts et limites…"/>
            <label>Votre conclusion et vos conseils au client</label><textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Expliquez pourquoi ce quartier vous semble être le meilleur compromis au regard de sa situation familiale, professionnelle et financière…"/>
            <div className="email-preview"><div className="email-preview-header"><Mail size={18}/><strong>Proposition de modèle de courriel</strong></div><pre>{emailText}</pre></div>
            <button className="button button-primary full" onClick={copyEmail}><Copy size={18}/>Copier le courriel final</button>
          </div>
        </section>}
      </main>
    </div>
    {selectedDistrict && <DistrictModal district={selectedDistrict} onClose={() => setSelectedDistrict(null)}/>}
    <footer className="footer">Activité pédagogique de géographie · La métropolisation, un processus mondial différencié</footer>
  </div>;
}

function LandingPage() {
  const [selected, setSelected] = useState("camille-julien");
  const [copied, setCopied] = useState(false);
  const link = `${window.location.origin}${window.location.pathname}?client=${selected}`;
  async function copyLink() { try { await navigator.clipboard.writeText(link); setCopied(true); } catch { window.prompt("Copiez ce lien :", link); } }
  return <div className="landing"><header className="landing-header"><Building2 size={30}/><span>AGENCE MÉTROPOLE</span></header><div className="landing-content"><span className="eyebrow">MISSION GÉOGRAPHIQUE</span><h1>Agent immobilier : trouver sa place dans la métropole parisienne</h1><p className="landing-intro">Vous êtes agent immobilier. Votre mission est de conseiller un quartier de la métropole parisienne à un client, en tenant compte de sa situation personnelle, familiale, professionnelle et financière.</p><div className="mission-objective"><strong>Objectif géographique</strong><p>Comprendre les fonctions métropolitaines de Paris à travers des cas concrets : économie, politique, recherche et innovation, transports et culture. En étudiant des quartiers aux caractéristiques différentes, vous découvrirez comment les activités, les habitants et les territoires s’organisent à l’échelle de la métropole.</p></div><div className="teacher-panel"><h2>Espace enseignant</h2><p>Sélectionnez le client attribué à un groupe. Le lien généré ouvrira directement sa mission.</p><div className="family-grid">{families.map((personFamily) => <button key={personFamily.id} className={`family-option ${selected === personFamily.id ? "active" : ""}`} onClick={() => { setSelected(personFamily.id); setCopied(false); }}><img src={personFamily.image} alt={personFamily.name}/><strong>{personFamily.name}</strong><small>Budget : {personFamily.budget} €</small></button>)}</div><div className="generated-link"><label>Lien de la mission attribuée</label><input readOnly value={link}/><button className="button button-primary full" onClick={copyLink}><Copy size={17}/>{copied ? "Lien copié" : "Copier le lien du groupe"}</button></div></div><div className="landing-note"><strong>Votre travail :</strong> étudier les quartiers, comparer leurs caractéristiques, choisir celui que vous souhaitez conseiller et justifier votre recommandation dans un courriel argumenté. Il n’existe pas nécessairement de réponse parfaite : votre capacité à justifier vos choix est essentielle.</div></div></div>;
}

function PageHeading({ title, subtitle }) { return <div className="page-heading"><span className="eyebrow">ESPACE DE TRAVAIL</span><h1>{title}</h1><p>{subtitle}</p></div>; }

function MissionPage({ family }) {
  return <section><PageHeading title="Bienvenue, équipe immobilière !" subtitle="Découvrez votre client et préparez votre mission de conseil."/>
    <div className="mission-banner"><div><span className="eyebrow">VOTRE CLIENT</span><h2>{family.name}</h2><p>{family.composition}</p></div><img src={family.image} alt={family.name} onError={(e) => { e.currentTarget.style.display = "none"; }}/></div>
    <div className="profile-grid"><div className="profile-stat"><span>Budget logement maximal</span><strong>{family.budget} €</strong><small>Par mois · scénario fictif</small></div><div className="profile-stat"><span>Revenu mensuel</span><strong>{family.income} €</strong><small>Scénario fictif</small></div><div className="profile-stat"><span>Chambres souhaitées</span><strong>{family.bedrooms}</strong><small>Repère pour comprendre les besoins du foyer</small></div></div>
    <div className="content-card"><h2>Les lieux de travail</h2>{family.jobs.map((job) => <div className="job-line" key={job.person}><strong>{job.person}</strong><span>{job.profession}</span><span>{job.workplace}</span></div>)}</div>
    <div className="mission-columns"><div className="content-card"><h2>Les besoins scolaires</h2>{family.schoolNeeds.length ? <ul>{family.schoolNeeds.map((item) => <li key={item}>{item}</li>)}</ul> : <p>Pas de besoin scolaire particulier.</p>}</div><div className="content-card"><h2>Loisirs et équipements</h2><ul>{family.leisureNeeds.map((item) => <li key={item}>{item}</li>)}</ul></div></div>
    <div className="content-card"><h2>Contraintes de mobilité</h2><ul>{family.mobility.map((item) => <li key={item}>{item}</li>)}</ul></div><div className="content-card"><h2>Vos attentes</h2><ul>{family.expectations.map((item) => <li key={item}>{item}</li>)}</ul></div>
    <div className="question-card"><span>VOTRE PROBLÉMATIQUE GÉOGRAPHIQUE</span><h2>{family.question}</h2><p>Fonction métropolitaine étudiée : <strong>{family.function}</strong></p></div>
    <div className="notice"><strong>Votre mission :</strong> conseiller un quartier parmi les dix territoires étudiés. Vous devrez mettre en relation les besoins de votre client avec les caractéristiques des quartiers : prix immobilier au mètre carré, transports, équipements, services, paysages, atouts et limites. L’objectif est de comprendre les fonctions métropolitaines de Paris à travers des situations concrètes et de justifier un choix géographique argumenté.</div>
  </section>;
}

function ComparisonRow({ label, items, render }) { return <tr><th>{label}</th>{items.map((item) => <td key={item.id}>{render(item) || "Non précisé dans le dossier"}</td>)}</tr>; }

function DistrictModal({ district, onClose }) {
  const dossier = neighborhoodData[district.id] || {};
  const list = (title, items) => <section className="dossier-section"><h4>{title}</h4>{items?.length ? <ul>{items.map((item, index) => <li key={`${title}-${index}`}>{item}</li>)}</ul> : <p className="muted">Information non précisée dans le dossier transmis.</p>}</section>;
  return <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}><div className="property-modal district-modal"><div className="modal-header"><div><span className="eyebrow">QUARTIER {district.id}</span><h2>{dossier.title || district.city}</h2></div><button className="icon-button" onClick={onClose} aria-label="Fermer"><X/></button></div>
    <div className="modal-photo">{district.image ? <img src={district.image} alt={`Paysage urbain de ${district.city}`}/> : <div className="photo-placeholder">Photographie du paysage urbain à intégrer</div>}</div>
    <h3>Localisation et paysage urbain</h3><p>{district.address}</p><p>{dossier.landscape || district.landscape}</p>{dossier.perimeterNote && <div className="notice">{dossier.perimeterNote}</div>}
    <h3>Informations générales et immobilier</h3>{dossier.statistics?.length > 0 && <div className="table-scroll"><table className="comparison-table"><tbody>{dossier.statistics.map(([label, value]) => <tr key={label}><th>{label}</th><td>{value}</td></tr>)}</tbody></table></div>}{dossier.propertyMarket && <p>{dossier.propertyMarket}</p>}
    <h3>Équipements, services et vie quotidienne</h3>{list("Écoles et établissements scolaires", dossier.schools)}{list("Petite enfance", dossier.earlyChildhood)}{list("Commerces et services", dossier.shopsServices)}{list("Parcs et espaces verts", dossier.parks)}{list("Sports", dossier.sports)}{list("Culture et loisirs", dossier.culture)}
    <h3>Transports et accessibilité</h3>{list("Principaux transports", dossier.transport || district.transport)}<h3>Les atouts du quartier</h3>{list("Avantages", dossier.advantages)}<h3>Les limites et contraintes</h3>{list("Limites", dossier.limits)}{dossier.conclusion && <div className="dossier-conclusion"><h3>À retenir</h3><p>{dossier.conclusion}</p></div>}
    <h3>Sources documentaires</h3><div className="source-links">{[...(dossier.sources || []), ...(district.sources || [])].filter((url, i, all) => all.indexOf(url) === i).map((url) => <a key={url} href={url} target="_blank" rel="noreferrer"><ExternalLink size={14}/>{new URL(url).hostname}</a>)}</div>
  </div></div>;
}
