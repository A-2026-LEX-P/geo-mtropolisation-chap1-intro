
// Profils fictifs des clients de l'agence immobilière.
// Les revenus et les situations personnelles sont des données de scénario
// créées pour l'activité pédagogique.

export const families = [
  {
    id: "camille-julien",
    name: "Camille et Julien",
    image: `${import.meta.env.BASE_URL}images/clients/camille-julien.png`,
    composition: "Couple avec deux enfants de 7 et 12 ans",
    adults: 2,
    children: 2,
    budget: 1950,
    bedrooms: 3,
    income: 5400,
    jobs: [
      {
        person: "Camille",
        profession: "Cadre dans la finance",
        workplace: "La Défense",
        address: "La Défense, Puteaux"
      },
      {
        person: "Julien",
        profession: "Enseignant dans un collège",
        workplace: "Un collège à Paris",
        address: "Paris"
      }
    ],
    schoolNeeds: [
      "École élémentaire pour l'enfant de 7 ans",
      "Collège pour l'enfant de 12 ans",
      "Accueil et activités périscolaires"
    ],
    leisureNeeds: [
      "Parcs et aires de jeux",
      "Équipements sportifs accessibles aux enfants",
      "Bibliothèque",
      "Activités culturelles pour enfants"
    ],
    mobility: [
      "Trajet quotidien vers La Défense pour Camille",
      "Trajet quotidien vers Paris pour Julien",
      "Déplacements scolaires et activités des enfants",
      "Limiter les temps de déplacement de l'ensemble du foyer"
    ],
    expectations: [
      "Au moins trois chambres",
      "Quartier adapté à la vie familiale",
      "Commerces accessibles à pied",
      "Accès pratique aux deux lieux de travail"
    ],
    question: "Comment concilier deux lieux de travail éloignés et la vie familiale ?",
    function: "Économique"
  },

  {
    id: "emilie",
    name: "Émilie",
    image: `${import.meta.env.BASE_URL}images/clients/emilie.png`,
    composition: "Mère seule avec un enfant de 9 ans",
    adults: 1,
    children: 1,
    budget: 960,
    bedrooms: 2,
    income: 2450,
    jobs: [
      {
        person: "Émilie",
        profession: "Collaboratrice parlementaire",
        workplace: "Assemblée nationale",
        address: "126 rue de l'Université, Paris"
      }
    ],
    schoolNeeds: [
      "École élémentaire pour son enfant de 9 ans",
      "Accueil périscolaire",
      "Centre de loisirs"
    ],
    leisureNeeds: [
      "Parcs et espaces de jeux",
      "Bibliothèques",
      "Équipements sportifs",
      "Activités culturelles et de loisirs pour enfants"
    ],
    mobility: [
      "Trajet quotidien vers l'Assemblée nationale",
      "Accès pratique aux transports en commun",
      "Déplacements entre le domicile, l'école et le travail"
    ],
    expectations: [
      "Deux chambres souhaitées",
      "Budget logement mensuel inférieur ou égal à 960 € par mois",
      "Quartier pratique pour une vie quotidienne avec un enfant",
      "Bonne desserte en transports en commun"
    ],
    question: "Comment se loger à proximité du centre avec un budget contraint ?",
    function: "Politique"
  },

  {
    id: "thomas-mehdi",
    name: "Thomas et Mehdi",
    image: `${import.meta.env.BASE_URL}images/clients/thomas-mehdi.png`,
    composition: "Couple avec un enfant de 4 ans",
    adults: 2,
    children: 1,
    budget: 1560,
    bedrooms: 2,
    income: 4300,
    jobs: [
      {
        person: "Thomas",
        profession: "Chercheur",
        workplace: "Paris-Saclay",
        address: "Plateau de Saclay"
      },
      {
        person: "Mehdi",
        profession: "Ingénieur",
        workplace: "Massy",
        address: "Massy"
      }
    ],
    schoolNeeds: [
      "Crèche ou structure de petite enfance",
      "École maternelle pour l'enfant de 4 ans",
      "Solutions de garde adaptées aux horaires des parents"
    ],
    leisureNeeds: [
      "Parcs et aires de jeux",
      "Bibliothèque",
      "Équipements sportifs",
      "Activités adaptées aux jeunes enfants"
    ],
    mobility: [
      "Accès quotidien au plateau de Saclay pour Thomas",
      "Accès quotidien à Massy pour Mehdi",
      "Déplacements liés à la garde et à la scolarité de l'enfant",
      "Transports pratiques entre le domicile et les deux lieux de travail"
    ],
    expectations: [
      "Au moins deux chambres",
      "Environnement adapté à un jeune enfant",
      "Proximité des services de petite enfance",
      "Transports pratiques vers Saclay et Massy"
    ],
    question: "Comment habiter à proximité des pôles scientifiques et d'innovation ?",
    function: "Scientifique et technologique"
  },

  {
    id: "lea",
    name: "Léa",
    image: `${import.meta.env.BASE_URL}images/clients/lea.png`,
    composition: "Personne seule",
    adults: 1,
    children: 0,
    budget: 600,
    bedrooms: 1,
    income: 1850,
    jobs: [
      {
        person: "Léa",
        profession: "Agente d'escale",
        workplace: "Aéroport Roissy-CDG",
        address: "Aéroport Paris-Charles-de-Gaulle"
      }
    ],
    schoolNeeds: [],
    leisureNeeds: [
      "Équipements sportifs",
      "Espaces verts",
      "Commerces de proximité",
      "Loisirs accessibles financièrement"
    ],
    mobility: [
      "Accès quotidien à l'aéroport Roissy-CDG",
      "Transports disponibles très tôt le matin",
      "Possibilités de retour tard le soir",
      "Correspondances fiables avec les horaires de travail"
    ],
    expectations: [
      "Studio ou T1",
      "Budget logement mensuel inférieur ou égal à 600 € par mois",
      "Trajet compatible avec des horaires de travail décalés",
      "Limiter les ruptures de charge et les temps d'attente"
    ],
    question: "Comment habiter dans une métropole lorsqu'on travaille avec des horaires décalés ?",
    function: "Transport"
  },

  {
    id: "hugo",
    name: "Hugo",
    image: `${import.meta.env.BASE_URL}images/clients/hugo.png`,
    composition: "Personne seule",
    adults: 1,
    children: 0,
    budget: 555,
    bedrooms: 1,
    income: 1650,
    jobs: [
      {
        person: "Hugo",
        profession: "Médiateur culturel",
        workplace: "Musée du Louvre",
        address: "Musée du Louvre, Paris"
      }
    ],
    schoolNeeds: [],
    leisureNeeds: [
      "Musées et lieux d'exposition",
      "Bibliothèques",
      "Cinémas",
      "Équipements culturels",
      "Espaces verts"
    ],
    mobility: [
      "Accès au musée du Louvre",
      "Transports en commun vers le centre de Paris",
      "Déplacements à coût modéré"
    ],
    expectations: [
      "Studio ou T1",
      "Budget logement mensuel inférieur ou égal à 555 € par mois",
      "Accès aux équipements culturels",
      "Limiter le coût et la durée des déplacements"
    ],
    question: "Comment accéder aux équipements culturels avec de faibles revenus ?",
    function: "Culturelle"
  }
];
