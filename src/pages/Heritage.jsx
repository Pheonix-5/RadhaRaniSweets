import React from 'react';
import { Link } from 'react-router-dom';
import { Crown, Heart, ShieldCheck, Sparkles } from 'lucide-react';
import MotionVisual from '../components/MotionVisual';

export default function Heritage() {
  return (
    <div className="section-wrap">
      <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 60px' }}>
        <span className="pill-badge"><Crown size={14} /> OUR ROYAL LEGACY</span>
        <h1 className="font-royal gold-shimmer-text" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', margin: '0 0 16px' }}>
          Made with Love, Served with Pride
        </h1>
        <p className="font-editorial" style={{ fontSize: '1.4rem', color: '#FBD9B4' }}>
          From the bustling lanes of Babu Chawani, Hapur to a modern sanctuary of sweets, savouries, bakery artistry, and cafe culture.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', alignItems: 'center', marginBottom: '70px' }}>
        <div className="luxury-card">
          <MotionVisual type="mithai" title="The Art of Royal Halwai Craft" subtitle="Heritage Kitchen Video / Photo Slot" height="340px" />
        </div>
        <div>
          <h2 className="font-royal" style={{ color: '#FFF0C2', fontSize: '1.8rem', marginBottom: '16px' }}>
            Vision of Tarun Kumar Garg
          </h2>
          <p style={{ color: 'rgba(253,248,240,0.82)', lineHeight: 1.8, marginBottom: '16px' }}>
            Founded with an unwavering dedication to purity and authentic North Indian flavour, <strong>Radha Rani Sweets &amp; Namkeen</strong> quickly became Hapur&apos;s trusted name for festive mithai and crisp tea-time savouries.
          </p>
          <p style={{ color: 'rgba(253,248,240,0.82)', lineHeight: 1.8, marginBottom: '24px' }}>
            Today, our flagship destination seamlessly pairs traditional brass-karahi craftsmanship with an artisanal 100% eggless bakery and a vibrant modern cafe—welcoming families, elders, and young coffee lovers alike.
          </p>
          <Link to="/contact" className="btn-gold-luxury">Visit Us in Hapur</Link>
        </div>
      </div>

      <div className="bento-grid">
        <div className="luxury-card" style={{ padding: '30px' }}>
          <Sparkles color="#E5B84B" size={30} style={{ marginBottom: '14px' }} />
          <h3 className="font-royal" style={{ color: '#FFF0C2' }}>Uncompromising Purity</h3>
          <p style={{ color: 'rgba(253,248,240,0.75)' }}>Only farm-fresh milk khoya, pure desi cow ghee, Kashmiri saffron, and premium whole dry fruits enter our kitchen.</p>
        </div>
        <div className="luxury-card" style={{ padding: '30px' }}>
          <ShieldCheck color="#E5B84B" size={30} style={{ marginBottom: '14px' }} />
          <h3 className="font-royal" style={{ color: '#FFF0C2' }}>100% Eggless Bakery</h3>
          <p style={{ color: 'rgba(253,248,240,0.75)' }}>Every cake, pastry, puff, and cookie is baked in a strictly pure-vegetarian environment without preservatives.</p>
        </div>
        <div className="luxury-card" style={{ padding: '30px' }}>
          <Heart color="#E5B84B" size={30} style={{ marginBottom: '14px' }} />
          <h3 className="font-royal" style={{ color: '#FFF0C2' }}>Atithi Devo Bhava</h3>
          <p style={{ color: 'rgba(253,248,240,0.75)' }}>Whether buying 250g of bhujia or planning a 500-guest wedding, every patron receives royal warmth.</p>
        </div>
      </div>
    </div>
  );
}
