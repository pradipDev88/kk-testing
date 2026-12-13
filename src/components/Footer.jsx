import { Link } from 'react-router-dom'
import './Footer.css'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>Kity Portfolio</h3>
          <p>
            Haute couture, bespoke tailoring, and editorial fashion direction.
            Crafted with artisanal textiles and modern silhouettes.
          </p>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/collections">Collections</Link>
            </li>
            <li>
              <Link to="/about">About Atelier</Link>
            </li>
            <li>
              <Link to="/contact">Book Consultation</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Atelier</h4>
          <ul>
            <li>Paris · Milan · Mumbai</li>
            <li>Tue – Sat, 10:00 – 19:00</li>
            <li>
              <a href="mailto:studio@kityportfolio.com">
                studio@kityportfolio.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {CURRENT_YEAR} Kity Portfolio. All rights reserved.</span>
      </div>
    </footer>
  )
}
