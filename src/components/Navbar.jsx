import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Phone, Instagram, MapPin } from 'lucide-react';

const navRoutes = [
  { path: '/', label: 'Home' },
  { path: '/heritage', label: 'Heritage' },
  { path: '/mithai', label: 'Royal Mithai' },
  { path: '/namkeen', label: 'Shahi Namkeen' },
  { path: '/bakery', label: 'Artisan Bakery' },
  { path: '/cafe', label: 'Royal Cafe' },
  { path: '/gifting', label: 'Festive Gifting' },
  { path: '/catering', label: 'Catering' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="royal-ribbon">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <MapPin size={14} color="#E5B84B" /> Babu Chawani, Hapur
          </span>
          <a href="tel:9319315399" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Phone size={14} color="#E5B84B" /> +91 9319315399
          </a>
        </div>
        <a
          href="https://instagram.com/radharanisweetsnamkeen"
          target="_blank"
          rel="noreferrer"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
        >
          <Instagram size={14} color="#E5B84B" /> @radharanisweetsnamkeen
        </a>
      </div>

      <header className="glass-nav">
        <div className="nav-inner">
          <Link to="/" className="brand-mark" onClick={() => setOpen(false)}>
            <div className="rr-crest">RR</div>
            <div>
              <div className="font-royal gold-shimmer-text" style={{ fontSize: '1.3rem', fontWeight: 900, letterSpacing: '1px' }}>
                RADHA RANI
              </div>
              <div className="font-editorial" style={{ fontSize: '0.92rem', color: '#FBD9B4', letterSpacing: '0.6px' }}>
                Sweets • Namkeen • Bakery &amp; Cafe
              </div>
            </div>
          </Link>

          <button
            className="mobile-toggle"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>

          <ul className={`nav-menu ${open ? 'open' : ''}`}>
            {navRoutes.map((route) => (
              <li key={route.path}>
                <NavLink
                  to={route.path}
                  end={route.path === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  {route.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </header>
    </>
  );
}
