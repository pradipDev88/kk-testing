import { Link } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import SectionHeading from '../components/SectionHeading'
import {
  FEATURED_COLLECTIONS,
  DESIGN_PROCESS,
  SERVICES,
  TESTIMONIALS,
} from '../data/collections'
import './HomePage.css'

export default function HomePage() {
  return (
    <div className="home-page">
      {/* Section 1: Full-screen Hero with auto-playing banners & 20-card carousel */}
      <HeroSection />

      {/* Section 2: Featured Collections */}
      <section className="page-section" id="featured-collections">
        <div className="section-container">
          <SectionHeading
            eyebrow="Signature Lines"
            title="Featured Collections"
            subtitle="Explore seasonal capsules blending sculptural tailoring, fluid silk draping, and heritage craftsmanship."
          />

          <div className="collections-grid">
            {FEATURED_COLLECTIONS.map((item) => (
              <article className="collection-card" key={item.id}>
                <div className="collection-card-media">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className="collection-card-body">
                  <span className="collection-tag">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="section-cta-row">
            <Link to="/collections" className="btn-primary">
              Explore All 20 Looks
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: About & Atelier Story */}
      <section className="page-section section-alt" id="atelier-story">
        <div className="section-container story-grid">
          <div className="story-content">
            <span className="section-eyebrow">The Atelier</span>
            <h2>Where architectural form meets fluid silk</h2>
            <p>
              Founded by Kity, the atelier bridges timeless haute couture
              techniques with contemporary minimalism. Every garment begins on
              the wooden dress form—draped by hand, refined across three
              fittings, and finished with bespoke textile detailing.
            </p>
            <Link to="/about" className="btn-outline">
              Read Kity&apos;s Story
            </Link>
          </div>

          <div className="story-stats">
            <div className="stat-box">
              <strong>12+</strong>
              <span>Runway Seasons</span>
            </div>
            <div className="stat-box">
              <strong>48+</strong>
              <span>Bespoke Couture Looks</span>
            </div>
            <div className="stat-box">
              <strong>100%</strong>
              <span>Hand-Finished Draping</span>
            </div>
            <div className="stat-box">
              <strong>3 Cities</strong>
              <span>Paris · Milan · Mumbai</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Design Process */}
      <section className="page-section" id="design-process">
        <div className="section-container">
          <SectionHeading
            eyebrow="Craftsmanship"
            title="From Sketch to Runway"
            subtitle="A disciplined four-stage creative workflow behind every bespoke silhouette."
          />

          <div className="process-grid">
            {DESIGN_PROCESS.map((item) => (
              <div className="process-card" key={item.step}>
                <span className="process-step">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Services & Offerings */}
      <section className="page-section section-alt" id="services">
        <div className="section-container">
          <SectionHeading
            eyebrow="Offerings"
            title="Atelier Services"
            subtitle="Tailored collaborations for private couture clients, editorial shoots, and luxury houses."
          />

          <div className="services-grid">
            {SERVICES.map((service) => (
              <div className="service-card" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Press & Client Testimonials */}
      <section className="page-section" id="testimonials">
        <div className="section-container">
          <SectionHeading
            eyebrow="Press & Clients"
            title="Words from the Front Row"
          />

          <div className="testimonials-grid">
            {TESTIMONIALS.map((item) => (
              <blockquote className="testimonial-card" key={item.author}>
                <p>&ldquo;{item.quote}&rdquo;</p>
                <footer>
                  <strong>{item.author}</strong>
                  <span>{item.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Private Consultation CTA */}
      <section className="page-section cta-banner" id="consultation">
        <div className="section-container cta-banner-inner">
          <span className="section-eyebrow">Private Appointments</span>
          <h2>Commission a bespoke silhouette</h2>
          <p>
            Book a private studio consultation in Paris, Milan, or Mumbai—or
            schedule a virtual fitting from anywhere in the world.
          </p>
          <Link to="/contact" className="btn-primary">
            Book a Consultation
          </Link>
        </div>
      </section>
    </div>
  )
}
