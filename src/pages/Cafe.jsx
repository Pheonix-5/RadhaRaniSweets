import React from 'react';
import { Link } from 'react-router-dom';
import { Coffee, UtensilsCrossed } from 'lucide-react';
import { cafeMenu } from '../data/royalMenuData';
import MotionVisual from '../components/MotionVisual';

export default function Cafe() {
  return (
    <div className="section-wrap">
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 55px' }}>
        <span className="pill-badge"><Coffee size={14} /> SIP • SAVOUR • UNWIND</span>
        <h1 className="font-royal gold-shimmer-text" style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', margin: '0 0 14px' }}>
          The Royal Cafe Lounge
        </h1>
        <p className="font-editorial" style={{ fontSize: '1.35rem', color: '#FBD9B4' }}>
          Where aromatic Kesar Kulhad Chai meets freshly ground Arabica espresso and gourmet cafe platters.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '32px' }}>
        <div className="luxury-card">
          <MotionVisual type="cafe" title="Royal Elixirs & Specialty Coffee" subtitle="GIF Slot: Pouring Saffron Chai & Latte Art" />
          <div className="card-content">
            <h2 className="font-royal" style={{ color: '#FFF0C2', fontSize: '1.45rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Coffee size={20} color="#E5B84B" /> Beverages &amp; Kulhad Bar
            </h2>
            <div style={{ display: 'grid', gap: '18px', marginTop: '14px' }}>
              {cafeMenu.beverages.map((b) => (
                <div key={b.name} style={{ borderBottom: '1px dashed rgba(229,184,75,0.25)', paddingBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: '#FFF0C2' }}>
                    <span>{b.name}</span>
                    <span style={{ color: '#10B981' }}>{b.price}</span>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(253,248,240,0.7)', marginTop: '4px' }}>{b.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="luxury-card">
          <MotionVisual type="bakery" title="Artisan Sandwiches, Pizza & Chaat" subtitle="GIF Slot: Cheese Pull Pizza & Club Sandwich" />
          <div className="card-content">
            <h2 className="font-royal" style={{ color: '#FFF0C2', fontSize: '1.45rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <UtensilsCrossed size={20} color="#E5B84B" /> Live Kitchen &amp; Fusion Bites
            </h2>
            <div style={{ display: 'grid', gap: '18px', marginTop: '14px' }}>
              {cafeMenu.platters.map((p) => (
                <div key={p.name} style={{ borderBottom: '1px dashed rgba(229,184,75,0.25)', paddingBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: '#FFF0C2' }}>
                    <span>{p.name}</span>
                    <span style={{ color: '#10B981' }}>{p.price}</span>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'rgba(253,248,240,0.7)', marginTop: '4px' }}>{p.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '48px' }}>
        <Link to="/contact" className="btn-gold-luxury">Reserve a Lounge Table at Babu Chawani</Link>
      </div>
    </div>
  );
}
