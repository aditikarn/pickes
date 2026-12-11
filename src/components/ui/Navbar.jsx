import React, { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { href: '#sculptures', id: 'sculptures', label: 'Sculptures' },
  { href: '#craft', id: 'craft', label: 'Craft' },
  { href: '#lookbook', id: 'lookbook', label: 'Lookbook' },
  { href: '#atelier', id: 'atelier', label: 'Atelier' },
];

/**
 * Navbar
 * ------
 * Minimal translucent Warm Editorial Ivory header with a luxury slide-down
 * drawer on mobile phones so all 5 chapters stay one tap away on any device.
 */
export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile menu cleanly if viewport resizes up to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className={`site-nav ${menuOpen ? 'is-menu-open' : ''}`}>
      <nav className="nav-inner" aria-label="Main navigation">
        <div className="nav-links">
          <a
            href="#sculptures"
            className={`nav-link ${activeSection === 'sculptures' ? 'is-active' : ''}`}
          >
            Sculptures
          </a>
          <a
            href="#craft"
            className={`nav-link ${activeSection === 'craft' ? 'is-active' : ''}`}
          >
            Craft
          </a>
        </div>

        <a
          href="#hero"
          className="brand-logo"
          aria-label="PICKES Home"
          onClick={handleLinkClick}
        >
          PICKES
        </a>

        <div className="nav-links nav-links--right">
          <a
            href="#lookbook"
            className={`nav-link ${activeSection === 'lookbook' ? 'is-active' : ''}`}
          >
            Lookbook
          </a>
          <a
            href="#atelier"
            className={`nav-link ${activeSection === 'atelier' ? 'is-active' : ''}`}
          >
            Atelier
          </a>
        </div>

        {/* Mobile menu button (visible <= 768px) */}
        <button
          type="button"
          className="nav-mobile-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="nav-burger-line" />
          <span className="nav-burger-line" />
        </button>
      </nav>

      {/* Mobile Luxury Slide-Down Drawer */}
      <div className={`nav-mobile-drawer ${menuOpen ? 'is-open' : ''}`}>
        <div className="nav-mobile-list">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              href={item.href}
              className={`nav-mobile-link ${activeSection === item.id ? 'is-active' : ''}`}
              onClick={handleLinkClick}
            >
              <span className="nav-mobile-num">0{idx + 2}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
