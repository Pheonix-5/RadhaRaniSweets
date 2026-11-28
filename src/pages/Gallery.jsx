import React from 'react';
import { Camera } from 'lucide-react';
import MotionVisual from '../components/MotionVisual';

const gallerySlots = [
  { title: 'Grand Mithai Darbar Counter', type: 'mithai', sub: 'Replace with Wide Storefront Photo / GIF' },
  { title: 'Royal Cafe Ambience & Seating', type: 'cafe', sub: 'Replace with Cafe Lounge Reel / Photo' },
  { title: 'Custom Multi-Tier Eggless Cake', type: 'bakery', sub: 'Replace with Bakery Showcase Photo' },
  { title: 'Saffron Jalebi & Rabri Live Pour', type: 'mithai', sub: 'Replace with Slow-Motion GIF' },
  { title: 'Wedding Bhaji & Festive Trunks', type: 'gifting', sub: 'Replace with Hamper Flatlay Photo' },
  { title: 'Artisan Cappuccino & Club Platter', type: 'cafe', sub: 'Replace with Cafe Table Photo' },
];

export default function Gallery() {
  return (
    <div className="section-wrap">
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 55px' }}>
        <span className="pill-badge"><Camera size={14} /> VISUAL SHOWCASE</span>
        <h1 className="font-royal gold-shimmer-text" style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', margin: '0 0 14px' }}>
          The Royal Gallery
        </h1>
        <p className="font-editorial" style={{ fontSize: '1.35rem', color: '#FBD9B4' }}>
          Kinetic media frames ready for your high-resolution photography, Instagram reels, and looping GIFs.
        </p>
      </div>

      <div className="bento-grid">
        {gallerySlots.map((slot) => (
          <div className="luxury-card" key={slot.title}>
            <MotionVisual type={slot.type} title={slot.title} subtitle={slot.sub} height="290px" />
          </div>
        ))}
      </div>
    </div>
  );
}
