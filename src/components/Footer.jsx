import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Instagram, Crown } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="royal-footer">
      <div
        style={{
          maxWidth: '1320px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '40px',
          paddingBottom: '45px',
          borderBottom: '1px solid rgba(229, 184, 75, 0.22)',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
            <div className="rr-crest" style={{ width: '42px', height: '42px', fontSize: '1.05rem' }}>RR</div>
            <span className="font-royal gold-shimmer-text" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
              RADHA RANI
            </span>
          </div>
          <p className="font-editorial" style={{ fontSize: '1.25rem', color: '#FFF0C2', fontStyle: 'italic', margin: '0 0 10px' }}>
            “A Tradition of Taste &amp; Sweetness”
          </p>
          <p style={{ color: 'rgba(253, 248, 240, 0.72)', fontSize: '0.9rem', lineHeight: 1.7 }}>
            Made with Love, Served with Pride. Hapur&apos;s premier royal destination for pure desi ghee mithai, crisp namkeens, 100% eggless artisan bakery, and gourmet cafe dining.
          </p>
        </div>

        <div>
          <h4 className="font-royal" style={{ color: '#E5B84B', marginBottom: '16px', fontSize: '1rem' }}>
            The Royal Menu
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px' }}>
            <li><Link to="/mithai" style={{ color: '#FBD9B4', textDecoration: 'none' }}>Shahi Desi Ghee Mithai</Link></li>
            <li><Link to="/namkeen" style={{ color: '#FBD9B4', textDecoration: 'none' }}>Artisanal Namkeen &amp; Chaat</Link></li>
            <li><Link to="/bakery" style={{ color: '#FBD9B4', textDecoration: 'none' }}>100% Eggless Artisan Bakery</Link></li>
            <li><Link to="/cafe" style={{ color: '#FBD9B4', textDecoration: 'none' }}>The Royal Cafe Lounge</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-royal" style={{ color: '#E5B84B', marginBottom: '16px', fontSize: '1rem' }}>
            Royal Experiences
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px' }}>
            <li><Link to="/gifting" style={{ color: '#FBD9B4', textDecoration: 'none' }}>Wedding &amp; Festive Hampers</Link></li>
            <li><Link to="/catering" style={{ color: '#FBD9B4', textDecoration: 'none' }}>Shahi Event Catering</Link></li>
            <li><Link to="/heritage" style={{ color: '#FBD9B4', textDecoration: 'none' }}>Our Story &amp; Legacy</Link></li>
            <li><Link to="/gallery" style={{ color: '#FBD9B4', textDecoration: 'none' }}>Visual Darbar Gallery</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-royal" style={{ color: '#E5B84B', marginBottom: '16px', fontSize: '1rem' }}>
            Visit Our Darbar
          </h4>
          <div style={{ display: 'grid', gap: '12px', fontSize: '0.92rem', color: '#FBD9B4' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Crown size={16} color="#E5B84B" /> <span>Proprietor: <strong>Tarun Kumar Garg</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <MapPin size={16} color="#E5B84B" /> <span>Babu Chawani, Hapur, UP</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Phone size={16} color="#E5B84B" /> <a href="tel:9319315399" style={{ color: '#FFF0C2', textDecoration: 'none' }}>+91 9319315399</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Instagram size={16} color="#E5B84B" /> <span>@radharanisweetsnamkeen</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', paddingTop: '24px', fontSize: '0.82rem', color: 'rgba(251, 217, 180, 0.6)' }}>
        &copy; 2026 Radha Rani Sweets &amp; Namkeen. All Rights Reserved. • Made with Love, Served with Pride.
      </div>
    </footer>
  );
}
