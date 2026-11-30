
import React, { useState } from 'react'
import './index.css'

const clients = [
  {
    id: 1,
    name: 'Camille et Sarah',
    function: 'Économique',
    issue: 'Concilier deux lieux de travail',
    description: 'Un couple avec deux enfants qui cherche un logement permettant de faciliter les déplacements professionnels des deux parents.',
    illustration: '/images/camille-sarah.png',
    details: 'Camille et Sarah doivent organiser leur vie familiale en tenant compte de deux lieux de travail différents. Leur choix résidentiel doit permettre de limiter les temps de trajet de chacune.'
  },
  {
    id: 2,
    name: 'Émilie',
    function: 'Politique',
    issue: 'Se loger avec un budget contraint',
    description: 'Une personne seule qui cherche un logement accessible financièrement.',
    illustration: '/images/emilie.png',
    details: 'Émilie dispose d’un budget limité. Elle doit trouver un logement abordable sans être trop éloignée des services, des commerces et des équipements de la métropole.'
  },
  {
    id: 3,
    name: 'Thomas et Mehdi',
    function: 'Scientifique et technologique',
    issue: 'Habiter près d’un pôle scientifique',
    description: 'Un couple qui souhaite habiter à proximité des lieux de recherche et d’innovation.',
    illustration: '/images/thomas-mehdi.png',
    details: 'Thomas et Mehdi souhaitent habiter à proximité d’un pôle scientifique et technologique pour faciliter leurs déplacements professionnels.'
  },
  {
    id: 4,
    name: 'Léa',
    function: 'Transport',
    issue: 'Travailler avec des horaires décalés',
    description: 'Une personne qui doit pouvoir se déplacer facilement malgré des horaires atypiques.',
    illustration: '/images/lea.png',
    details: 'Léa travaille avec des horaires décalés. Elle doit pouvoir compter sur des solutions de transport adaptées, y compris tôt le matin ou tard le soir.'
  },
  {
    id: 5,
    name: 'Hugo',
    function: 'Culturelle',
    issue: 'Accéder aux équipements culturels',
    description: 'Une personne qui souhaite vivre à proximité des lieux culturels de la métropole.',
    illustration: '/images/hugo.png',
    details: 'Hugo souhaite profiter de la richesse culturelle de la métropole : musées, théâtres, cinémas, salles de spectacle et autres équipements.'
  }
]

function App() {
  const [selectedClient, setSelectedClient] = useState(null)

  return (
    <main className="app">
      <header className="hero">
        <p className="eyebrow">EXPLORER LA MÉTROPOLE</p>
        <h1>Où habiter dans la métropole ?</h1>
        <p>
          Cinq profils, cinq situations de vie et autant de façons
          de choisir son lieu d’habitation.
        </p>
      </header>

      <section className="clients">
        <h2>Découvrez les habitants</h2>
        <p className="intro">
          Choisissez un profil pour découvrir ses besoins et ses contraintes.
        </p>

        <div className="client-grid">
          {clients.map((client) => (
            <article
              className={`client-card ${selectedClient?.id === client.id ? 'selected' : ''}`}
              key={client.id}
              onClick={() => setSelectedClient(
                selectedClient?.id === client.id ? null : client
              )}
            >
              <img src={client.illustration} alt={`Illustration de ${client.name}`} />

              <div className="client-content">
                <span className="function">{client.function}</span>
                <h3>{client.name}</h3>
                <p>{client.description}</p>
                <strong>Enjeu géographique</strong>
                <p>{client.issue}</p>
                <span className="discover">
                  Découvrir le profil →
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedClient && (
        <section className="detail-section">
          <div className="detail-card">
            <button
              className="close-button"
              onClick={() => setSelectedClient(null)}
            >
              ✕ Fermer
            </button>

            <p className="eyebrow">VOTRE PROFIL</p>
            <h2>{selectedClient.name}</h2>
            <span className="function">
              Fonction métropolitaine : {selectedClient.function}
            </span>

            <h3>Votre situation</h3>
            <p>{selectedClient.details}</p>

            <h3>Votre enjeu géographique</h3>
            <p>{selectedClient.issue}</p>

            <div className="next-step">
              Prochaine étape : rechercher un lieu de vie adapté à vos besoins.
            </div>
          </div>
        </section>
      )}

      <footer className="footer">
        <p>Explorer la métropole · Comprendre les choix résidentiels</p>
      </footer>
    </main>
  )
}

export default App
