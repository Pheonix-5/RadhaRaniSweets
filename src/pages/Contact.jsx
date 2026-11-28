import React, { useState } from 'react';
import { MapPin, Phone, Instagram, Clock, Crown, CheckCircle2 } from 'lucide-react';
import MotionVisual from '../components/MotionVisual';

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="section-wrap">
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 55px' }}>
        <span className="pill-badge"><MapPin size={14} /> VISIT OUR DARBAR</span>
        <h1 className="font-royal gold-shimmer-text" style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', margin: '0 0 14px' }}>
          Connect With Radha Rani
        </h1>
        <p className="font-editorial" style={{ fontSize: '1.35rem', color: '#FBD9B4' }}>
          Babu Chawani, Hapur — Custom cake bookings, festive bulk orders, and cafe table reservations.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '40px' }}>
        <div className="luxury-card" style={{ padding: '32px' }}>
          <h2 className="font-royal" style={{ color: '#FFF0C2', fontSize: '1.5rem', marginBottom: '20px' }}>
            Radha Rani Sweets &amp; Namkeen
          </h2>
          <div style={{ display: 'grid', gap: '16px', color: '#FBD9B4', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Crown color="#E5B84B" size={20} /> <span>Proprietor: <strong>Tarun Kumar Garg</strong></span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <MapPin color="#E5B84B" size={20} /> <span>Babu Chawani, Hapur, Uttar Pradesh</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Phone color="#E5B84B" size={20} /> <a href="tel:9319315399" style={{ color: '#FFF0C2', fontWeight: 700, textDecoration: 'none' }}>+91 9319315399</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Instagram color="#E5B84B" size={20} /> <a href="https://instagram.com/radharanisweetsnamkeen" target="_blank" rel="noreferrer" style={{ color: '#FFF0C2', textDecoration: 'none' }}>@radharanisweetsnamkeen</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Clock color="#E5B84B" size={20} /> <span>Open Daily: 8:00 AM – 10:30 PM</span>
            </div>
          </div>

          <MotionVisual type="location" title="Babu Chawani, Hapur — Interactive Map Slot" subtitle="Embed Google Map Iframe Here" height="200px" />
        </div>

        <div className="luxury-card" style={{ padding: '32px' }}>
          <h3 className="font-royal" style={{ color: '#FFF0C2', fontSize: '1.4rem', marginBottom: '18px' }}>
            Send a Direct Order or Message
          </h3>
          {sent ? (
            <div style={{ padding: '24px', borderRadius: '14px', background: 'rgba(16, 185, 129, 0.15)', border: '1px solid #10B981', color: '#FFF0C2' }}>
              <CheckCircle2 color="#10B981" size={28} style={{ marginBottom: '10px' }} />
              <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>Message Sent Successfully!</div>
              <p style={{ fontSize: '0.9rem', margin: '8px 0 0' }}>
                Thank you for contacting Radha Rani Sweets &amp; Namkeen. We will get back to you right away.
              </p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ display: 'grid', gap: '16px' }}>
              <input className="royal-input" type="text" required placeholder="Your Full Name" />
              <input className="royal-input" type="tel" required placeholder="Mobile / WhatsApp Number" />
              <select className="royal-input">
                <option>Custom Eggless Cake / Bakery Order</option>
                <option>Shahi Mithai / Namkeen Bulk Box</option>
                <option>Royal Cafe Table Reservation</option>
                <option>General Inquiry</option>
              </select>
              <textarea className="royal-input" rows="4" required placeholder="Write your message or order details..." />
              <button type="submit" className="btn-gold-luxury" style={{ justifyContent: 'center' }}>
                Send Royal Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
