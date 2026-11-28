import React, { useState } from 'react';
import { Utensils, CheckCircle2 } from 'lucide-react';
import MotionVisual from '../components/MotionVisual';

export default function Catering() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="section-wrap">
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 55px' }}>
        <span className="pill-badge"><Utensils size={14} /> SHAHI DAWAT</span>
        <h1 className="font-royal gold-shimmer-text" style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', margin: '0 0 14px' }}>
          Royal Event &amp; Wedding Catering
        </h1>
        <p className="font-editorial" style={{ fontSize: '1.35rem', color: '#FBD9B4' }}>
          Live desi ghee jalebi stations, Hapur chaat bazaars, espresso bars, and grand wedding dessert tables.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '40px', alignItems: 'start' }}>
        <div className="luxury-card">
          <MotionVisual type="catering" title="Live Shahi Halwai & Chaat Counters" subtitle="Event Setup Video / Photo Slot" height="260px" />
          <div className="card-content">
            <h3 className="font-royal" style={{ color: '#FFF0C2', fontSize: '1.35rem' }}>Signature Live Stalls</h3>
            <ul style={{ color: 'rgba(253,248,240,0.8)', lineHeight: 1.9, paddingLeft: '18px' }}>
              <li>Live Kesar Jalebi &amp; Slow-Simmered Lachha Rabri</li>
              <li>Royal Hapur Chaat &amp; Stuffed Raj Kachori Bazaar</li>
              <li>Live Cafe Espresso, Mocktail &amp; Saffron Kulhad Chai Bar</li>
              <li>Multi-Tier 100% Eggless Wedding Cakes &amp; Pastry Towers</li>
            </ul>
          </div>
        </div>

        <div className="luxury-card" style={{ padding: '32px' }}>
          <h3 className="font-royal" style={{ color: '#FFF0C2', fontSize: '1.4rem', marginBottom: '18px' }}>
            Request a Royal Catering Proposal
          </h3>
          {submitted ? (
            <div style={{ padding: '24px', borderRadius: '14px', background: 'rgba(16, 185, 129, 0.15)', border: '1px solid #10B981', color: '#FFF0C2' }}>
              <CheckCircle2 color="#10B981" size={28} style={{ marginBottom: '10px' }} />
              <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>Shukriya! Inquiry Received</div>
              <p style={{ fontSize: '0.9rem', margin: '8px 0 0' }}>
                Tarun Kumar Garg &amp; our catering team will contact you shortly to curate your menu.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '16px' }}>
              <input className="royal-input" type="text" required placeholder="Your Full Name" />
              <input className="royal-input" type="tel" required placeholder="Phone / WhatsApp Number (e.g. 9319315399)" />
              <select className="royal-input">
                <option>Wedding / Engagement Celebration</option>
                <option>Birthday / Anniversary Party</option>
                <option>Corporate / Festive Gathering</option>
              </select>
              <input className="royal-input" type="text" required placeholder="Event Date & Estimated Guests (e.g. 250 Guests)" />
              <textarea className="royal-input" rows="3" placeholder="Tell us about preferred mithai, live counters, or custom cakes..." />
              <button type="submit" className="btn-gold-luxury" style={{ justifyContent: 'center' }}>
                Submit Royal Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
