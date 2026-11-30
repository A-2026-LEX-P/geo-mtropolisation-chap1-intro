// Les dix quartiers retenus pour l'activité. Les données détaillées sont dans neighborhoods.js.
export const properties = [
  {
    "id": "A",
    "city": "Paris 6e",
    "type": "Paris intra-muros",
    "address": "Quartier Saint-Germain-des-Prés, Paris 6e",
    "landscape": "Quartier central, dense et patrimonial.",
    "coordinates": [
      48.8508,
      2.3348
    ],
    "transport": [
      "Métro 4",
      "Métro 10",
      "RER B à proximité"
    ],
    "image": `${import.meta.env.BASE_URL}images/quartiers/A-paris-6e.jpg`,
    "sources": [
      "https://www.paris.fr/",
      "https://www.education.gouv.fr/annuaire",
      "https://www.openstreetmap.org/"
    ]
  },
  {
    "id": "B",
    "city": "Courbevoie",
    "type": "Petite couronne",
    "address": "Quartier Bécon, Courbevoie",
    "landscape": "Ville dense de banlieue proche, résidentielle et tertiaire.",
    "coordinates": [
      48.9065,
      2.2595
    ],
    "transport": [
      "Transilien L",
      "Bus",
      "RER A à proximité selon trajet"
    ],
    "image": `${import.meta.env.BASE_URL}images/quartiers/B-courbevoie.jpg`,
    "sources": [
      "https://www.ville-courbevoie.fr/",
      "https://www.education.gouv.fr/annuaire",
      "https://www.iledefrance-mobilites.fr/"
    ]
  },
  {
    "id": "C",
    "city": "Saint-Denis",
    "type": "Petite couronne",
    "address": "Centre-ville, Saint-Denis",
    "landscape": "Ville populaire, ancienne et en transformation.",
    "coordinates": [
      48.9362,
      2.3574
    ],
    "transport": [
      "Métro 13",
      "Tramway T1",
      "RER D à proximité"
    ],
    "image": `${import.meta.env.BASE_URL}images/quartiers/C-saint-denis.jpg`,
    "sources": [
      "https://www.saintdenis.fr/",
      "https://www.education.gouv.fr/annuaire",
      "https://www.iledefrance-mobilites.fr/"
    ]
  },
  {
    "id": "D",
    "city": "Massy",
    "type": "Grande couronne",
    "address": "Quartier Atlantis, Massy",
    "landscape": "Pôle urbain organisé autour d'un important nœud de transport.",
    "coordinates": [
      48.7265,
      2.2609
    ],
    "transport": [
      "RER B",
      "RER C",
      "TGV",
      "Bus"
    ],
    "image": `${import.meta.env.BASE_URL}images/quartiers/D-massy.jpg`,
    "sources": [
      "https://www.ville-massy.fr/",
      "https://www.education.gouv.fr/annuaire",
      "https://www.iledefrance-mobilites.fr/"
    ]
  },
  {
    "id": "E",
    "city": "Roissy-en-France",
    "type": "Grande couronne",
    "address": "Centre de Roissy-en-France",
    "landscape": "Commune périurbaine marquée par les fonctions aéroportuaires.",
    "coordinates": [
      49.0044,
      2.517
    ],
    "transport": [
      "Bus",
      "Réseau de bus vers Roissy-CDG"
    ],
    "image": `${import.meta.env.BASE_URL}images/quartiers/E-roissy-en-france.jpg`,
    "sources": [
      "https://www.roissyenfrance.fr/",
      "https://www.iledefrance-mobilites.fr/",
      "https://www.openstreetmap.org/"
    ]
  },
  {
    "id": "F",
    "city": "Cergy",
    "type": "Grande couronne",
    "address": "Cergy-Préfecture",
    "landscape": "Ville nouvelle, grands ensembles, équipements et espaces verts.",
    "coordinates": [
      49.0364,
      2.0761
    ],
    "transport": [
      "RER A",
      "Transilien L",
      "Bus"
    ],
    "image": `${import.meta.env.BASE_URL}images/quartiers/F-cergy.jpg`,
    "sources": [
      "https://www.cergy.fr/",
      "https://www.education.gouv.fr/annuaire",
      "https://www.iledefrance-mobilites.fr/"
    ]
  },
  {
    "id": "G",
    "city": "Paris 10e",
    "type": "Paris intra-muros",
    "address": "Quartier du canal Saint-Martin, Paris 10e",
    "landscape": "Quartier dense et animé autour du canal Saint-Martin, de ses quais, passerelles, commerces et gares.",
    "coordinates": [
      48.8798,
      2.3553
    ],
    "transport": [
      "Métros 4, 5 et 7",
      "RER B",
      "RER D",
      "Transilien"
    ],
    "image": `${import.meta.env.BASE_URL}images/quartiers/G-paris-10e.jpg`,
    "sources": [
      "https://mairie10.paris.fr/",
      "https://www.education.gouv.fr/annuaire",
      "https://www.iledefrance-mobilites.fr/"
    ]
  },
  {
    "id": "H",
    "city": "Paris 13e",
    "type": "Paris intra-muros",
    "address": "Quartier Bibliothèque, Paris 13e",
    "landscape": "Quartier moderne, résidentiel, universitaire et culturel.",
    "coordinates": [
      48.8338,
      2.376
    ],
    "transport": [
      "Métro 14",
      "Métro 6 à proximité",
      "RER C"
    ],
    "image": `${import.meta.env.BASE_URL}images/quartiers/H-paris-13e.jpg`,
    "sources": [
      "https://mairie13.paris.fr/",
      "https://www.bnf.fr/",
      "https://www.iledefrance-mobilites.fr/"
    ]
  },
  {
    "id": "I",
    "city": "Vitry-sur-Seine",
    "type": "Petite couronne",
    "address": "Centre-ville, Vitry-sur-Seine",
    "landscape": "Ville dense, quartiers résidentiels et espaces de renouvellement urbain.",
    "coordinates": [
      48.7877,
      2.3928
    ],
    "transport": [
      "RER C",
      "Tramway T9",
      "Bus"
    ],
    "image": `${import.meta.env.BASE_URL}images/quartiers/I-vitry-sur-seine.jpg`,
    "sources": [
      "https://www.vitry94.fr/",
      "https://www.education.gouv.fr/annuaire",
      "https://www.iledefrance-mobilites.fr/"
    ]
  },
  {
    "id": "J",
    "city": "Touquin",
    "type": "Commune semi-rurale",
    "address": "Centre-bourg de Touquin",
    "landscape": "Paysage semi-rural, habitat moins dense et espaces agricoles.",
    "coordinates": [
      48.7345,
      3.018
    ],
    "transport": [
      "Bus locaux",
      "Correspondances ferroviaires à étudier"
    ],
    "image": `${import.meta.env.BASE_URL}images/quartiers/J-touquin.jpg`,
    "sources": [
      "https://www.touquin.fr/",
      "https://www.iledefrance-mobilites.fr/",
      "https://www.openstreetmap.org/"
    ]
  }
];
