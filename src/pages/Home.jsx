import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Crown, Flame, Cake, Coffee, ShieldCheck, Award } from 'lucide-react';
import MandalaSVG from '../components/MandalaSVG';
import MotionVisual from '../components/MotionVisual';

export default function Home() {
  return (
    <div>
      {/* Hero Sanctuary */}
      <section className="hero-sanctuary">
        <div className="hero-glow-orb" />
        <MandalaSVG className="mandala-bg-layer" />
        <MandalaSVG className="mandala-bg-inner" />

        <div className="hero-content">
          <div className="pill-badge">
            <Sparkles size={14} /> Hapur&apos;s Royal Culinary Darbar • Babu Chawani
          </div>

          <h1
            className="font-royal gold-shimmer-text"
            style={{ fontSize: 'clamp(2.4rem, 5.5vw, 4.5rem)', lineHeight: 1.12, margin: '0 0 18px' }}
          >
            A Tradition of Taste &amp; Sweetness
          </h1>

          <p
            className="font-editorial"
            style={{
              fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)',
              color: '#FBD9B4',
              maxWidth: '760px',
              margin: '0 auto 36px',
              lineHeight: 1.5,
            }}
          >
            Made with Love, Served with Pride — Where heirloom Indian Mithai &amp; Shahi Namkeen meet a contemporary Artisan Bakery &amp; Royal Cafe.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link to="/mithai" className="btn-gold-luxury">
              Explore Royal Mithai <ArrowRight size={18} />
            </Link>
            <Link to="/cafe" className="btn-glass-royal">
              Step Into The Cafe &amp; Bakery
            </Link>
          </div>
        </div>
      </section>

      {/* Kinetic Gold Marquee */}
      <div className="royal-marquee">
        <div className="marquee-track">
          ✦ PURE DESI GHEE MITHAI &nbsp;&nbsp;•&nbsp;&nbsp; 100% EGGLESS ARTISAN BAKERY &nbsp;&nbsp;•&nbsp;&nbsp; SHAHI KULHAD CHAI &amp; ESPRESSO LOUNGE &nbsp;&nbsp;•&nbsp;&nbsp; CRISP BIKANERI &amp; HAPUR NAMKEEN &nbsp;&nbsp;•&nbsp;&nbsp; ROYAL WEDDING BHAJI BOXES &nbsp;&nbsp;•&nbsp;&nbsp; PURE DESI GHEE MITHAI &nbsp;&nbsp;•&nbsp;&nbsp; 100% EGGLESS ARTISAN BAKERY &nbsp;&nbsp;•&nbsp;&nbsp; SHAHI KULHAD CHAI &amp; ESPRESSO LOUNGE &nbsp;&nbsp;•&nbsp;&nbsp; CRISP BIKANERI &amp; HAPUR NAMKEEN &nbsp;&nbsp;•&nbsp;&nbsp; ROYAL WEDDING BHAJI BOXES &nbsp;&nbsp;
        </div>
      </div>

      {/* Four Royal Realms Bento Grid */}
      <section className="section-wrap">
        <div style={{ textAlign: 'center', marginBottom: '55px' }}>
          <span className="pill-badge">THE FOUR REALMS</span>
          <h2 className="font-royal gold-shimmer-text" style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)', margin: '0 0 12px' }}>
            Crafted for Royalty, Served Daily
          </h2>
          <p style={{ color: 'rgba(253, 248, 240, 0.72)', maxWidth: '640px', margin: '0 auto' }}>
            Discover four distinct culinary experiences under one regal roof at Radha Rani, Babu Chawani, Hapur.
          </p>
        </div>

        <div className="bento-grid">
          <div className="luxury-card">
            <MotionVisual type="mithai" title="Shahi Desi Ghee Mithai" subtitle="GIF / Video Loop Slot: Saffron Kaju Katli" />
            <div className="card-content">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#E5B84B', fontSize: '0.8rem', fontWeight: 700, marginBottom: '8px' }}>
                  <Crown size={15} /> HERITAGE CONFECTIONS
                </div>
                <h3 className="font-royal" style={{ fontSize: '1.35rem', color: '#FFF0C2', margin: '0 0 10px' }}>
                  Royal Mithai
                </h3>
                <p style={{ color: 'rgba(253, 248, 240, 0.75)', fontSize: '0.92rem' }}>
                  Kesar Kaju Katli, Motichoor Laddoo, and slow-simmered Rasmalai crafted every morning in pure cow ghee.
                </p>
              </div>
              <Link to="/mithai" className="btn-glass-royal" style={{ marginTop: '20px', justifyContent: 'center' }}>
                Enter Mithai Darbar <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="luxury-card">
            <MotionVisual type="namkeen" title="Shahi Namkeen & Chaat" subtitle="GIF / Video Loop Slot: Crisp Bhujia & Kachori" />
            <div className="card-content">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#E5B84B', fontSize: '0.8rem', fontWeight: 700, marginBottom: '8px' }}>
                  <Flame size={15} /> SAVOURY CRAFTSMANSHIP
                </div>
                <h3 className="font-royal" style={{ fontSize: '1.35rem', color: '#FFF0C2', margin: '0 0 10px' }}>
                  Shahi Namkeen
                </h3>
                <p style={{ color: 'rgba(253, 248, 240, 0.75)', fontSize: '0.92rem' }}>
                  Navratan Mixture, Kali Mirch Kaju, and piping-hot Hapur Khasta Kachoris spiced with heirloom masalas.
                </p>
              </div>
              <Link to="/namkeen" className="btn-glass-royal" style={{ marginTop: '20px', justifyContent: 'center' }}>
                Explore Savouries <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="luxury-card">
            <MotionVisual type="bakery" title="100% Eggless Artisan Bakery" subtitle="GIF / Video Loop Slot: Rasmalai Fusion Cake" />
            <div className="card-content">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#E5B84B', fontSize: '0.8rem', fontWeight: 700, marginBottom: '8px' }}>
                  <Cake size={15} /> OVEN-FRESH LUXURY
                </div>
                <h3 className="font-royal" style={{ fontSize: '1.35rem', color: '#FFF0C2', margin: '0 0 10px' }}>
                  Artisan Bakery
                </h3>
                <p style={{ color: 'rgba(253, 248, 240, 0.75)', fontSize: '0.92rem' }}>
                  Bespoke celebration cakes, 64-layer tandoori paneer puffs, and roasted almond biscotti baked fresh daily.
                </p>
              </div>
              <Link to="/bakery" className="btn-glass-royal" style={{ marginTop: '20px', justifyContent: 'center' }}>
                Browse Bakery <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="luxury-card">
            <MotionVisual type="cafe" title="The Royal Cafe Lounge" subtitle="GIF / Video Loop Slot: Steaming Kulhad Chai & Latte" />
            <div className="card-content">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#E5B84B', fontSize: '0.8rem', fontWeight: 700, marginBottom: '8px' }}>
                  <Coffee size={15} /> MODERN LOUNGE
                </div>
                <h3 className="font-royal" style={{ fontSize: '1.35rem', color: '#FFF0C2', margin: '0 0 10px' }}>
                  Royal Cafe
                </h3>
                <p style={{ color: 'rgba(253, 248, 240, 0.75)', fontSize: '0.92rem' }}>
                  Sip saffron kulhad chai or freshly ground Arabica espresso paired with wood-fired style pizzas and club sandwiches.
                </p>
              </div>
              <Link to="/cafe" className="btn-glass-royal" style={{ marginTop: '20px', justifyContent: 'center' }}>
                View Cafe Menu <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Proprietor & Legacy Spotlight */}
      <section style={{ background: 'linear-gradient(180deg, rgba(69,4,19,0.35), rgba(18,2,6,0.9))', borderTop: '1px solid rgba(229,184,75,0.2)', borderBottom: '1px solid rgba(229,184,75,0.2)' }}>
        <div className="section-wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'center' }}>
          <div>
            <span className="pill-badge">HAPUR&apos;S LANDMARK OF HOSPITALITY</span>
            <h2 className="font-royal gold-shimmer-text" style={{ fontSize: '2.2rem', margin: '0 0 18px' }}>
              Curated by Tarun Kumar Garg
            </h2>
            <p style={{ color: '#FBD9B4', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '20px' }}>
              At <strong>Radha Rani Sweets &amp; Namkeen</strong> in Babu Chawani, Hapur, we believe every celebration deserves royal grandeur. By uniting time-honoured halwai mastery with a contemporary pure-vegetarian bakery and cafe lounge, we bring generations together around one table.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '28px' }}>
              <div style={{ padding: '16px', borderRadius: '14px', background: 'rgba(229,184,75,0.08)', border: '1px solid rgba(229,184,75,0.25)' }}>
                <ShieldCheck color="#E5B84B" size={24} style={{ marginBottom: '8px' }} />
                <div style={{ fontWeight: 700, color: '#FFF0C2' }}>100% Pure &amp; Eggless</div>
                <div style={{ fontSize: '0.82rem', color: 'rgba(253,248,240,0.7)' }}>Dedicated vegetarian royal kitchen</div>
              </div>
              <div style={{ padding: '16px', borderRadius: '14px', background: 'rgba(229,184,75,0.08)', border: '1px solid rgba(229,184,75,0.25)' }}>
                <Award color="#E5B84B" size={24} style={{ marginBottom: '8px' }} />
                <div style={{ fontWeight: 700, color: '#FFF0C2' }}>Pure Desi Ghee</div>
                <div style={{ fontSize: '0.82rem', color: 'rgba(253,248,240,0.7)' }}>Handpicked saffron &amp; dry fruits</div>
              </div>
            </div>
            <Link to="/heritage" className="btn-gold-luxury">
              Discover Our Heritage <ArrowRight size={18} />
            </Link>
          </div>

          <div className="luxury-card">
            <MotionVisual
              type="location"
              title="Radha Rani Flagship Darbar — Babu Chawani, Hapur"
              subtitle="Hero Ambience Reel / Storefront Photo Placeholder"
              height="360px"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
