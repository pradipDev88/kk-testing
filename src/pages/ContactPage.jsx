import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import './ContactPage.css'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Bespoke Couture Gown',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="contact-page">
      <div className="section-container">
        <SectionHeading
          eyebrow="Contact Atelier"
          title="Book a Private Consultation"
          subtitle="Reach out for custom couture commissions, editorial pulls, or creative collaborations."
        />

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Studio Details</h3>
            <p>
              Available for private fittings and creative direction across
              Paris, Milan, and Mumbai, as well as virtual consultations
              worldwide.
            </p>
            <div className="contact-details-list">
              <div>
                <strong>Email</strong>
                <span>studio@kityportfolio.com</span>
              </div>
              <div>
                <strong>Hours</strong>
                <span>Tuesday – Saturday, 10:00 – 19:00</span>
              </div>
              <div>
                <strong>Press &amp; Styling</strong>
                <span>press@kityportfolio.com</span>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap">
            {submitted ? (
              <div className="contact-success" role="status">
                <h3>Inquiry Received</h3>
                <p>
                  Thank you, {formData.name || 'guest'}. Kity&apos;s atelier
                  team will respond to <strong>{formData.email}</strong> within
                  24 hours.
                </p>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    setSubmitted(false)
                    setFormData({
                      name: '',
                      email: '',
                      service: 'Bespoke Couture Gown',
                      message: '',
                    })
                  }}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <label>
                  Full Name
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Email Address
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </label>

                <label>
                  Inquiry Type
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option>Bespoke Couture Gown</option>
                    <option>Editorial &amp; Runway Styling</option>
                    <option>Capsule Collection Design</option>
                    <option>Press &amp; Showroom Pull</option>
                  </select>
                </label>

                <label>
                  Project Details
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell us about your event, timeline, or creative brief..."
                    value={formData.message}
                    onChange={handleChange}
                  />
                </label>

                <button type="submit" className="btn-primary">
                  Request Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
