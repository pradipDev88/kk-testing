import { useEffect, useRef, useCallback } from 'react'
import { LOOKBOOK_CARDS } from '../data/collections'
import './HeroCarousel.css'

const CARD_WIDTH = 400
const CARD_GAP = 16
const STEP_SIZE = CARD_WIDTH + CARD_GAP
const AUTOPLAY_SPEED_PX_PER_SEC = 110

export default function HeroCarousel({ cards = LOOKBOOK_CARDS }) {
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const offsetRef = useRef(0)
  const directionRef = useRef(1)
  const lastTimeRef = useRef(null)
  const rafRef = useRef(null)
  const touchStartXRef = useRef(null)

  const getMaxOffset = useCallback(() => {
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track) return 0
    return Math.max(0, track.scrollWidth - viewport.clientWidth)
  }, [])

  const applyTransform = useCallback((nextOffset) => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(-${nextOffset}px, 0, 0)`
    }
  }, [])

  useEffect(() => {
    const step = (timestamp) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = timestamp
      }
      const dt = Math.min((timestamp - lastTimeRef.current) / 1000, 0.05)
      lastTimeRef.current = timestamp

      const maxOffset = getMaxOffset()
      if (maxOffset > 0) {
        let next =
          offsetRef.current +
          directionRef.current * AUTOPLAY_SPEED_PX_PER_SEC * dt

        if (next >= maxOffset) {
          next = maxOffset
          directionRef.current = -1
        } else if (next <= 0) {
          next = 0
          directionRef.current = 1
        }

        offsetRef.current = next
        applyTransform(next)
      }

      rafRef.current = requestAnimationFrame(step)
    }

    rafRef.current = requestAnimationFrame(step)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      lastTimeRef.current = null
    }
  }, [getMaxOffset, applyTransform])

  const nudgeBy = useCallback(
    (delta) => {
      const maxOffset = getMaxOffset()
      if (maxOffset <= 0) return
      const next = Math.max(0, Math.min(maxOffset, offsetRef.current + delta))
      offsetRef.current = next
      if (next >= maxOffset) {
        directionRef.current = -1
      } else if (next <= 0) {
        directionRef.current = 1
      }
      applyTransform(next)
    },
    [getMaxOffset, applyTransform],
  )

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current
    touchStartXRef.current = null
    if (Math.abs(deltaX) < 30) return
    nudgeBy(deltaX < 0 ? STEP_SIZE : -STEP_SIZE)
  }

  return (
    <div
      className="hero-carousel"
      aria-roledescription="carousel"
      aria-label="Kity Portfolio fashion showcase"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="hero-carousel-viewport" ref={viewportRef}>
        <div className="hero-carousel-track" ref={trackRef}>
          {cards.map((card) => (
            <article className="hero-carousel-card" key={card.id}>
              <img
                src={card.image}
                alt={`${card.title} — ${card.category}`}
                width={400}
                height={200}
                className="hero-carousel-image"
                loading="eager"
                draggable={false}
              />
              <div className="hero-carousel-caption">
                <span className="hero-carousel-tag">{card.category}</span>
                <span className="hero-carousel-name">{card.title}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
