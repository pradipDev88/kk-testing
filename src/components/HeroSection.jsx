import { useState, useEffect } from 'react'
import HeroCarousel from './HeroCarousel'
import atelierBanner from '../assets/atelier-banner.jpg'
import heroBanner from '../assets/hero-banner.jpg'
import './HeroSection.css'

const HERO_BANNERS = [
  {
    id: 'atelier-couture',
    src: atelierBanner,
    alt: 'Parisian Haute Couture Atelier Backdrop',
  },
  {
    id: 'atelier-indigo',
    src: heroBanner,
    alt: 'Kity Fashion Atelier Backdrop',
  },
]

const BANNER_INTERVAL_MS = 3500

export default function HeroSection() {
  const [activeBanner, setActiveBanner] = useState(0)

  useEffect(() => {
    if (HERO_BANNERS.length <= 1) return
    const timer = setInterval(() => {
      setActiveBanner((prev) => (prev + 1) % HERO_BANNERS.length)
    }, BANNER_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="hero-section" id="home">
      <div className="hero-bg-slideshow" aria-hidden="true">
        {HERO_BANNERS.map((banner, idx) => (
          <div
            key={banner.id}
            className={`hero-bg-slide${idx === activeBanner ? ' is-active' : ''}`}
            style={{ backgroundImage: `url("${banner.src}")` }}
          />
        ))}
        <div className="hero-bg-overlay" />
      </div>

      <div className="hero-header">
        <span className="hero-eyebrow">Kity Portfolio · Fashion Designer</span>
        <h1 className="hero-heading">
          Crafting timeless silhouettes &amp; modern couture
        </h1>
        <p className="hero-subtitle">
          Hi, I&apos;m Kity — a fashion designer &amp; creative director
          blending artisanal draping, luxury textiles, and contemporary runway
          aesthetics.
        </p>
      </div>

      <HeroCarousel />
    </section>
  )
}
