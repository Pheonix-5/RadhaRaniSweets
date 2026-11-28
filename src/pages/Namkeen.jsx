import React from 'react';
import { Link } from 'react-router-dom';
import { namkeenItems } from '../data/royalMenuData';
import MotionVisual from '../components/MotionVisual';

export default function Namkeen() {
  return (
    <div className="section-wrap">
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 55px' }}>
        <span className="pill-badge">CRISP & HEIRLOOM SPICED</span>
        <h1 className="font-royal gold-shimmer-text" style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', margin: '0 0 14px' }}>
          Shahi Namkeen & Savouries
        </h1>
        <p className="font-editorial" style={{ fontSize: '1.35rem', color: '#FBD9B4' }}>
          Golden tea-time mixtures, roasted dry fruits, and piping-hot Hapur special kachoris.
        </p>
      </div>

      <div className="bento-grid">
        {namkeenItems.map((item) => (
          <div className="luxury-card" key={item.name}>
            <MotionVisual type="namkeen" title={item.visual} subtitle="Product Photo / GIF Slot" />
            <div className="card-content">
              <div>
                <span style={{ fontSize: '0.72rem', letterSpacing: '1.5px', textTransform: 'uppercase', color: '#E5B84B', fontWeight: 700 }}>
                  ✦ {item.tag}
                </span>
                <h3 className="font-royal" style={{ color: '#FFF0C2', fontSize: '1.3rem', margin: '8px 0 10px' }}>
                  {item.name}
                </h3>
                <p style={{ color: 'rgba(253,248,240,0.75)', fontSize: '0.92rem', lineHeight: 1.65 }}>
                  {item.desc}
                </p>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px', paddingTop: '14px', borderTop: '1px solid rgba(229,184,75,0.2)' }}>
                <span style={{ color: '#10B981', fontWeight: 700, fontSize: '1.1rem' }}>{item.price}</span>
                <Link to="/contact" style={{ color: '#FFF0C2', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 600 }}>
                  Order / Inquire →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
