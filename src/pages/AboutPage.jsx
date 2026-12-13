import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import atelierBanner from '../assets/atelier-banner.jpg'
import './AboutPage.css'

const MILESTONES = [
  {
    year: '2021',
    title: 'Atelier Founded',
    detail:
      'Opened the first private draping studio focused on zero-waste silk eveningwear.',
  },
  {
    year: '2023',
    title: 'Milan Emerging Designers',
    detail:
      'Presented the 16-look Sculpted Monochrome capsule to international press.',
  },
  {
    year: '2025',
    title: 'Paris Couture Showcase',
    detail:
      'Debuted hand-beaded organza and heritage handloom silhouettes.',
  },
  {
    year: '2026',
    title: 'Kity Portfolio Studio',
    detail:
      'Expanding bespoke bridal, red-carpet commissions, and creative direction.',
  },
]

export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="section-container">
        <SectionHeading
          eyebrow="About Kity"
          title="Artisanal Couture, Modern Poise"
          subtitle="A closer look at the designer, philosophy, and textile craft behind Kity Portfolio."
        />

        <div className="about-hero-card">
          <img
            src={atelierBanner}
            alt="Kity Fashion Atelier"
            className="about-banner-img"
          />
          <div className="about-copy">
            <h2>Design Philosophy</h2>
            <p>
              Every garment created in the Kity atelier balances sculptural
              structure with weightless movement. Drawing inspiration from
              classical draping and contemporary architecture, each piece is
              tailored to celebrate the wearer&apos;s natural form.
            </p>
            <p>
              We partner directly with heritage silk weavers and sustainable
              mills to ensure every textile carries depth, longevity, and
              tactile luxury.
            </p>
            <Link to="/contact" className="btn-primary">
              Schedule a Studio Visit
            </Link>
          </div>
        </div>

        <div className="milestones-section">
          <h3>Studio Milestones</h3>
          <div className="milestones-grid">
            {MILESTONES.map((item) => (
              <div className="milestone-card" key={item.year}>
                <span className="milestone-year">{item.year}</span>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
