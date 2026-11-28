import React from 'react';
import { Sparkles, Crown, Flame, Coffee, Cake, Gift, Utensils, Camera, MapPin } from 'lucide-react';

const iconMap = {
  mithai: Crown,
  namkeen: Flame,
  bakery: Cake,
  cafe: Coffee,
  gifting: Gift,
  catering: Utensils,
  gallery: Camera,
  location: MapPin,
  default: Sparkles,
};

export default function MotionVisual({
  type = 'default',
  title,
  subtitle = 'Royal Media Slot • Add Photo / GIF / Loop Video',
  height = '240px',
}) {
  const IconComponent = iconMap[type] || Sparkles;

  return (
    <div className="motion-media-frame" style={{ height }}>
      <div className="motion-ring">
        <IconComponent size={34} strokeWidth={1.6} />
      </div>
      <div className="frame-caption">{title}</div>
      <div className="frame-subtag">✦ {subtitle} ✦</div>
    </div>
  );
}
