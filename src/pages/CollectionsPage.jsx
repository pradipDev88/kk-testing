import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import { LOOKBOOK_CARDS, COLLECTION_CATEGORIES } from '../data/collections'
import './CollectionsPage.css'

export default function CollectionsPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredLooks =
    activeCategory === 'All'
      ? LOOKBOOK_CARDS
      : LOOKBOOK_CARDS.filter((item) => item.category === activeCategory)

  return (
    <div className="collections-page">
      <div className="section-container">
        <SectionHeading
          eyebrow="Lookbook Archive"
          title="Fashion Collections"
          subtitle="Browse runway silhouettes, atelier studies, and bespoke eveningwear crafted across recent seasons."
        />

        <div
          className="filter-bar"
          role="tablist"
          aria-label="Filter collections by category"
        >
          {COLLECTION_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-btn${
                activeCategory === category ? ' is-active' : ''
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="lookbook-grid">
          {filteredLooks.map((look) => (
            <article className="lookbook-card" key={look.id}>
              <div className="lookbook-media">
                <img src={look.image} alt={look.title} loading="lazy" />
              </div>
              <div className="lookbook-info">
                <span className="lookbook-cat">{look.category}</span>
                <h3>{look.title}</h3>
                <p>{look.season}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
