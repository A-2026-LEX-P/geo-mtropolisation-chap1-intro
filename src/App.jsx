
import React from 'react'
import './index.css'

const clients = [
  {
    id: 1,
    name: 'Camille et Sarah',
    function: 'Économique',
    issue: 'Concilier deux lieux de travail',
    description:
      'Un couple avec deux enfants qui cherche un logement permettant de faciliter les déplacements professionnels des deux parents.',
    illustration: '/images/camille-sarah.png'
  },
  {
    id: 2,
    name: 'Émilie',
    function: 'Politique',
    issue: 'Se loger avec un budget contraint',
    description:
      'Une personne seule qui cherche un logement accessible financièrement.',
    illustration: '/images/emilie.png'
  },
  {
    id: 3,
    name: 'Thomas et Mehdi',
    function: 'Scientifique et technologique',
    issue: 'Habiter près d’un pôle scientifique',
    description:
      'Un couple qui souhaite habiter à proximité des lieux de recherche et d’innovation.',
    illustration: '/images/thomas-mehdi.png'
  },
  {
    id: 4,
    name: 'Léa',
    function: 'Transport',
    issue: 'Travailler avec des horaires décalés',
    description:
      'Une personne qui doit pouvoir se déplacer facilement malgré des horaires de travail atypiques.',
    illustration: '/images/lea.png'
  },
  {
    id: 5,
    name: 'Hugo',
    function: 'Culturelle',
    issue: 'Accéder aux équipements culturels',
    description:
      'Une personne qui souhaite vivre à proximité des lieux culturels de la métropole.',
    illustration: '/images/hugo.png'
  }
]

function App() {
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
        <div className="client-grid">
          {clients.map((client) => (
            <article className="client-card" key={client.id}>
              <img
                src={client.illustration}
                alt={`Illustration de ${client.name}`}
              />
              <div className="client-content">
                <span className="function">
                  {client.function}
                </span>
                <h3>{client.name}</h3>
                <p>{client.description}</p>
                <strong>Enjeu géographique</strong>
                <p>{client.issue}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
