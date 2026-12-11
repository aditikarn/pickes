import React, { useEffect, useState } from 'react';
import { SCULPTURES } from '../../data/sculptures';

/**
 * Chapter 05 — Private Atelier Inquiry Footer
 * -------------------------------------------
 * Deep Espresso (#1D1915) editorial footer with champagne gold hairline form inputs
 * and instant static-site confirmation feedback (no backend server required!).
 */
export default function AtelierFooter({ preselectedPiece }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    piece: preselectedPiece || 'Architectural Cuff',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  // Sync dropdown if visitor clicked "Inquire About This Piece" from the 3D Inspector
  useEffect(() => {
    if (preselectedPiece) {
      setFormData((prev) => ({ ...prev, piece: preselectedPiece }));
      setSubmitted(false);
    }
  }, [preselectedPiece]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <footer id="atelier" className="atelier-footer">
      <div className="atelier-inner">
        {/* Left Brand & Atelier Info Column */}
        <div>
          <p className="footer-wordmark">PICKES</p>
          <h2 className="footer-heading">Private Atelier Inquiry</h2>
          <p className="footer-meta">
            Place Vendôme Atelier, Paris &nbsp;·&nbsp; By Private Appointment
            <br />
            atelier@pickes.com &nbsp;·&nbsp; +33 (0)1 42 68 50 18
          </p>
          <p className="footer-atelier-note">
            Every PICKES sculpture is cast to order in certified recycled 18k
            gold and finished by hand. Request a private viewing, bespoke ring
            sizing, or custom finish consultation with our master goldsmiths.
          </p>
        </div>

        {/* Right Hairline Inquiry Form */}
        <div>
          {submitted ? (
            <div className="form-confirmation" role="status" aria-live="polite">
              <h4>Private Viewing Requested</h4>
              <p>
                Thank you, <strong>{formData.name}</strong>. Our Paris atelier
                has received your inquiry regarding{' '}
                <strong>{formData.piece}</strong> and will reply to{' '}
                <strong>{formData.email}</strong> within one business day.
              </p>
              <button
                type="button"
                className="form-reset-btn"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    name: '',
                    email: '',
                    piece: 'Architectural Cuff',
                    message: '',
                  });
                }}
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form className="atelier-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label className="form-label" htmlFor="atelier-name">
                  Name
                </label>
                <input
                  id="atelier-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your full name"
                  className="form-input"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="atelier-email">
                  Email
                </label>
                <input
                  id="atelier-email"
                  name="email"
                  type="email"
                  required
                  placeholder="name@example.com"
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="atelier-piece">
                  Select Piece
                </label>
                <select
                  id="atelier-piece"
                  name="piece"
                  className="form-select"
                  value={formData.piece}
                  onChange={handleChange}
                >
                  {SCULPTURES.map((piece) => (
                    <option key={piece.id} value={piece.shortTitle}>
                      {piece.shortTitle} ({piece.weight} · {piece.purity})
                    </option>
                  ))}
                  <option value="Full Collection Private Viewing">
                    Full Collection Private Viewing
                  </option>
                </select>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="atelier-message">
                  Message
                </label>
                <textarea
                  id="atelier-message"
                  name="message"
                  placeholder="Preferred metal finish, ring size, or appointment date..."
                  className="form-textarea"
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="form-submit">
                Request Private Viewing
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} PICKES Maison Joaillière. All rights reserved.</span>
        <span>Contemporary Sculptural Gold · Interactive 3D Static Edition</span>
      </div>
    </footer>
  );
}
