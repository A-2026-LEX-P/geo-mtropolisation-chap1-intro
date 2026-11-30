
/*
 * Catalogue des dix logements de l'activité.
 *
 * Données immobilières : simulations pédagogiques.
 * Informations géographiques : à compléter à partir des fiches
 * documentaires et des sources vérifiées.
 *
 * image : photographie du paysage urbain du quartier
 * districtImage : carte de situation du quartier
 */

export const properties = [
  {
    id: "A",
    city: "Paris 6e",
    type: "Paris intra-muros",
    address: "Quartier Saint-Germain-des-Prés, Paris 6e",
    rent: 1650,
    surface: 43,
    bedrooms: 1,
    rooms: 2,
    floor: "2e étage",
    description: "Appartement ancien dans un immeuble parisien.",
    landscape: "Quartier central, dense et patrimonial.",
    coordinates: [48.8508, 2.3348],

    features: [
      "Appartement dans un immeuble ancien",
      "Commerces de proximité",
      "Nombreux équipements culturels",
      "Espaces publics très fréquentés"
    ],

    transport: ["Métro 4", "Métro 10", "RER B à proximité"],

    workAccess: [
      "Accès central à Paris",
      "Correspondances vers les principaux pôles"
    ],

    // Visuels à intégrer
    image: "/images/quartiers/A-paris-6e.jpg",
    districtImage: "", // aucune carte statique n’est fournie dans l’archive ; carte interactive disponible

    // Informations géographiques détaillées à compléter
    schools: [],
    earlyChildhood: [],
    parks: [],
    sports: [],
    culture: [],
    shopsServices: [],

    suitability: "single",

    sources: [
      "https://www.paris.fr/",
      "https://www.education.gouv.fr/annuaire",
      "https://www.openstreetmap.org/"
    ]
  },

  {
    id: "B",
    city: "Courbevoie",
    type: "Petite couronne",
    address: "Quartier Bécon, Courbevoie",
    rent: 1750,
    surface: 78,
    bedrooms: 3,
    rooms: 4,
    floor: "3e étage",
    description: "Appartement familial dans un quartier résidentiel.",
    landscape: "Ville dense de banlieue proche, résidentielle et tertiaire.",
    coordinates: [48.9065, 2.2595],

    features: [
      "Commerces de quartier",
      "Écoles et établissements scolaires",
      "Équipements sportifs",
      "Parcs et jardins"
    ],

    transport: ["Transilien L", "Bus", "RER A à proximité selon trajet"],

    workAccess: [
      "Accès à La Défense",
      "Accès à Paris par le réseau ferroviaire"
    ],

    image: "/images/quartiers/B-courbevoie.jpg",
    districtImage: "", // aucune carte statique n’est fournie dans l’archive ; carte interactive disponible

    schools: [],
    earlyChildhood: [],
    parks: [],
    sports: [],
    culture: [],
    shopsServices: [],

    suitability: "family",

    sources: [
      "https://www.ville-courbevoie.fr/",
      "https://www.education.gouv.fr/annuaire",
      "https://www.iledefrance-mobilites.fr/"
    ]
  },

  {
    id: "C",
    city: "Saint-Denis",
    type: "Petite couronne",
    address: "Centre-ville, Saint-Denis",
    rent: 1250,
    surface: 72,
    bedrooms: 3,
    rooms: 4,
    floor: "2e étage",
    description: "Appartement familial dans un quartier urbain dense.",
    landscape: "Ville populaire, ancienne et en transformation.",
    coordinates: [48.9362, 2.3574],

    features: [
      "Équipements scolaires",
      "Commerces de proximité",
      "Équipements culturels",
      "Espaces publics et sportifs"
    ],

    transport: ["Métro 13", "Tramway T1", "RER D à proximité"],

    workAccess: [
      "Correspondances vers Paris",
      "Accès possible à La Défense"
    ],

    image: "/images/quartiers/C-saint-denis.jpg",
    districtImage: "", // aucune carte statique n’est fournie dans l’archive ; carte interactive disponible

    schools: [],
    earlyChildhood: [],
    parks: [],
    sports: [],
    culture: [],
    shopsServices: [],

    suitability: "family",

    sources: [
      "https://www.saintdenis.fr/",
      "https://www.education.gouv.fr/annuaire",
      "https://www.iledefrance-mobilites.fr/"
    ]
  },

  {
    id: "D",
    city: "Massy",
    type: "Grande couronne",
    address: "Quartier Atlantis, Massy",
    rent: 1450,
    surface: 75,
    bedrooms: 3,
    rooms: 4,
    floor: "4e étage",
    description: "Appartement familial dans un quartier récent.",
    landscape: "Pôle urbain organisé autour d'un important nœud de transport.",
    coordinates: [48.7265, 2.2609],

    features: [
      "Établissements scolaires",
      "Commerces et services",
      "Espaces verts",
      "Équipements sportifs et culturels"
    ],

    transport: ["RER B", "RER C", "TGV", "Bus"],

    workAccess: [
      "Accès à Massy",
      "Correspondances vers le plateau de Saclay"
    ],

    image: "/images/quartiers/D-massy.jpg",
    districtImage: "", // aucune carte statique n’est fournie dans l’archive ; carte interactive disponible

    schools: [],
    earlyChildhood: [],
    parks: [],
    sports: [],
    culture: [],
    shopsServices: [],

    suitability: "family",

    sources: [
      "https://www.ville-massy.fr/",
      "https://www.education.gouv.fr/annuaire",
      "https://www.iledefrance-mobilites.fr/"
    ]
  },

  {
    id: "E",
    city: "Roissy-en-France",
    type: "Grande couronne",
    address: "Centre de Roissy-en-France",
    rent: 560,
    surface: 27,
    bedrooms: 1,
    rooms: 1,
    floor: "1er étage",
    description: "Petit logement dans une commune proche de l'aéroport.",
    landscape: "Commune périurbaine marquée par les fonctions aéroportuaires.",
    coordinates: [49.0044, 2.5170],

    features: [
      "Commerces de proximité",
      "Espaces verts",
      "Services municipaux",
      "Équipements de loisirs"
    ],

    transport: ["Bus", "Réseau de bus vers Roissy-CDG"],

    workAccess: [
      "Proximité de l'aéroport",
      "Dépendance aux horaires des transports"
    ],

    image: "/images/quartiers/E-roissy-en-france.jpg",
    districtImage: "", // aucune carte statique n’est fournie dans l’archive ; carte interactive disponible

    schools: [],
    earlyChildhood: [],
    parks: [],
    sports: [],
    culture: [],
    shopsServices: [],

    suitability: "single",

    sources: [
      "https://www.roissyenfrance.fr/",
      "https://www.iledefrance-mobilites.fr/",
      "https://www.openstreetmap.org/"
    ]
  },

  {
    id: "F",
    city: "Cergy",
    type: "Grande couronne",
    address: "Cergy-Préfecture",
    rent: 850,
    surface: 65,
    bedrooms: 2,
    rooms: 3,
    floor: "3e étage",
    description: "Appartement dans un quartier organisé autour d'un pôle urbain.",
    landscape: "Ville nouvelle, grands ensembles, équipements et espaces verts.",
    coordinates: [49.0364, 2.0761],

    features: [
      "Établissements scolaires",
      "Université",
      "Commerces",
      "Équipements sportifs",
      "Parcs et espaces de loisirs"
    ],

    transport: ["RER A", "Transilien L", "Bus"],

    workAccess: [
      "Accès à Paris par le RER A",
      "Correspondances nécessaires pour certains pôles"
    ],

    image: "/images/quartiers/F-cergy.jpg",
    districtImage: "", // aucune carte statique n’est fournie dans l’archive ; carte interactive disponible

    schools: [],
    earlyChildhood: [],
    parks: [],
    sports: [],
    culture: [],
    shopsServices: [],

    suitability: "family",

    sources: [
      "https://www.cergy.fr/",
      "https://www.education.gouv.fr/annuaire",
      "https://www.iledefrance-mobilites.fr/"
    ]
  },

  {
    id: "G",
    city: "Paris 10e",
    type: "Paris intra-muros",
    address: "Quartier du canal Saint-Martin, Paris 10e",
    rent: 1150,
    surface: 32,
    bedrooms: 1,
    rooms: 2,
    floor: "4e étage",
    description: "Petit appartement dans un quartier central animé.",
    landscape: "Quartier dense et animé autour du canal Saint-Martin, de ses quais, passerelles, commerces et gares.",
    coordinates: [48.8798, 2.3553],

    features: [
      "Commerces nombreux",
      "Équipements culturels",
      "Écoles",
      "Canal Saint-Martin à proximité"
    ],

    transport: ["Métros 4, 5 et 7", "RER B", "RER D", "Transilien"],

    workAccess: [
      "Très bonne connexion ferroviaire",
      "Accès aux différents pôles par correspondances"
    ],

    image: "/images/quartiers/G-paris-10e.jpg",
    districtImage: "", // aucune carte statique n’est fournie dans l’archive ; carte interactive disponible

    schools: [],
    earlyChildhood: [],
    parks: [],
    sports: [],
    culture: [],
    shopsServices: [],

    suitability: "single",

    sources: [
      "https://mairie10.paris.fr/",
      "https://www.education.gouv.fr/annuaire",
      "https://www.iledefrance-mobilites.fr/"
    ]
  },

  {
    id: "H",
    city: "Paris 13e",
    type: "Paris intra-muros",
    address: "Quartier Bibliothèque, Paris 13e",
    rent: 1450,
    surface: 55,
    bedrooms: 2,
    rooms: 3,
    floor: "5e étage",
    description: "Appartement dans un quartier récent et dense.",
    landscape: "Quartier moderne, résidentiel, universitaire et culturel.",
    coordinates: [48.8338, 2.3760],

    features: [
      "Bibliothèque François-Mitterrand",
      "Équipements universitaires",
      "Commerces",
      "Espaces verts",
      "Équipements sportifs"
    ],

    transport: ["Métro 14", "Métro 6 à proximité", "RER C"],

    workAccess: [
      "Accès au centre de Paris",
      "Correspondances vers les pôles d'emploi"
    ],

    image: "/images/quartiers/H-paris-13e.jpg",
    districtImage: "", // aucune carte statique n’est fournie dans l’archive ; carte interactive disponible

    schools: [],
    earlyChildhood: [],
    parks: [],
    sports: [],
    culture: [],
    shopsServices: [],

    suitability: "family",

    sources: [
      "https://mairie13.paris.fr/",
      "https://www.bnf.fr/",
      "https://www.iledefrance-mobilites.fr/"
    ]
  },

  {
    id: "I",
    city: "Vitry-sur-Seine",
    type: "Petite couronne",
    address: "Centre-ville, Vitry-sur-Seine",
    rent: 1100,
    surface: 64,
    bedrooms: 2,
    rooms: 3,
    floor: "2e étage",
    description: "Appartement dans une commune résidentielle de proche banlieue.",
    landscape: "Ville dense, quartiers résidentiels et espaces de renouvellement urbain.",
    coordinates: [48.7877, 2.3928],

    features: [
      "Écoles et collèges",
      "Équipements culturels",
      "Commerces",
      "Parcs et équipements sportifs"
    ],

    transport: ["RER C", "Tramway T9", "Bus"],

    workAccess: [
      "Accès à Paris",
      "Correspondances vers les pôles métropolitains"
    ],

    image: "/images/quartiers/I-vitry-sur-seine.jpg",
    districtImage: "", // aucune carte statique n’est fournie dans l’archive ; carte interactive disponible

    schools: [],
    earlyChildhood: [],
    parks: [],
    sports: [],
    culture: [],
    shopsServices: [],

    suitability: "family",

    sources: [
      "https://www.vitry94.fr/",
      "https://www.education.gouv.fr/annuaire",
      "https://www.iledefrance-mobilites.fr/"
    ]
  },

  {
    id: "J",
    city: "Touquin",
    type: "Commune semi-rurale",
    address: "Centre-bourg de Touquin",
    rent: 700,
    surface: 75,
    bedrooms: 2,
    rooms: 3,
    floor: "Maison individuelle",
    description: "Logement dans une commune de petite taille.",
    landscape: "Paysage semi-rural, habitat moins dense et espaces agricoles.",
    coordinates: [48.7345, 3.0180],

    features: [
      "Équipements communaux",
      "Espaces naturels",
      "Commerces et services limités",
      "Dépendance aux déplacements motorisés"
    ],

    transport: ["Bus locaux", "Correspondances ferroviaires à étudier"],

    workAccess: [
      "Trajets longs vers Paris",
      "Dépendance à la voiture selon les horaires"
    ],

    image: "/images/quartiers/J-touquin.jpg",
    districtImage: "", // aucune carte statique n’est fournie dans l’archive ; carte interactive disponible

    schools: [],
    earlyChildhood: [],
    parks: [],
    sports: [],
    culture: [],
    shopsServices: [],

    suitability: "family",

    sources: [
      "https://www.touquin.fr/",
      "https://www.iledefrance-mobilites.fr/",
      "https://www.openstreetmap.org/"
    ]
  }
];
