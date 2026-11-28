import React from 'react';
import { Link } from 'react-router-dom';
import { Gift } from 'lucide-react';
import MotionVisual from '../components/MotionVisual';

const hampers = [
  {
    title: 'Rajwada Wedding Bhaji Boxes',
    tag: 'Royal Trousseau',
    price: 'Custom Packs from ₹650',
    desc: 'Gold-embossed velvet & rigid boxes curated with Kaju Katli, roasted nuts, and artisanal savouries for wedding invitations.',
  },
  {
    title: 'Diwali & Rakhi Treasure Trunks',
    tag: 'Festive Luxury',
    price: '₹1,250 – ₹3,500',
    desc: 'Assorted saffron mithai, badam-pista biscotti, masala cashews, and handcrafted brass diyas.',
  },
  {
    title: 'Executive Corporate Hampers',
    tag: 'Bespoke Branding',
    price: 'Bulk Pricing Available',
    desc: 'Custom-monogrammed hampers combining gourmet brownies, dry fruit jars, and signature sweets for clients and teams.',
  },
];

export default function Gifting() {
  return (
    <div className="section-wrap">
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 55px' }}>
        <span className="pill-badge"><Gift size={14} /> ROYAL TROUSSEAU &amp; HAMPERS</span>
        <h1 className="font-royal gold-shimmer-text" style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', margin: '0 0 14px' }}>
          Festive &amp; Wedding Gifting
        </h1>
        <p className="font-editorial" style={{ fontSize: '1.35rem', color: '#FBD9B4' }}>
          Present your warmest blessings in gold-filigree keepsake boxes crafted for weddings, festivals, and milestones.
        </p>
      </div>

      <div className="bento-grid">
        {hampers.map((h) => (
          <div className="luxury-card" key={h.title}>
            <MotionVisual type="gifting" title={h.title} subtitle="Hamper Unboxing GIF / Photo Slot" />
            <div className="card-content">
              <div>
                <span style={{ fontSize: '0.75rem', letterSpacing: '1.5px', textTransform: 'uppercase', color: '#E5B84B', fontWeight: 700 }}>
                  ✦ {h.tag}
                </span>
                <h3 className="font-royal" style={{ color: '#FFF0C2', fontSize: '1.3rem', margin: '8px 0 10px' }}>
                  {h.title}
                </h3>
                <p style={{ color: 'rgba(253,248,240,0.75)', fontSize: '0.92rem' }}>{h.desc}</p>
              </div>
              <div style={{ marginTop: '20px', paddingTop: '14px', borderTop: '1px solid rgba(229,184,75,0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: '#10B981', fontWeight: 700 }}>{h.price}</span>
                <Link to="/contact" className="btn-glass-royal" style={{ padding: '8px 18px', fontSize: '0.82rem' }}>
                  Customize Box
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
