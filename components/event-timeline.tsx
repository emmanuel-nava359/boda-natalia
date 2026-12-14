import { CakeSlice, Church, Clock3, Drum, GlassWater, Heart, MapPin, MoonStar, Music2, UtensilsCrossed } from 'lucide-react';
import { weddingSchedule } from '@/lib/wedding';

const icons = {
  church: Church,
  venue: MapPin,
  civil: Heart,
  banquet: UtensilsCrossed,
  toast: GlassWater,
  dance: Music2,
  cake: CakeSlice,
  drum: Drum,
  goodbye: MoonStar,
};

export default function EventTimeline() {
  return (
    <section className="timeline-band" aria-labelledby="program-title">
      <div className="page-container">
        <p className="eyebrow">CADA INSTANTE CUENTA</p>
        <h2 className="section-title" id="program-title">El programa de <em>nuestro gran día</em></h2>
        <p className="timeline-intro">Sábado 13 de febrero de 2027 · Chiautla, Estado de México</p>
        <ol className="event-timeline">
          {weddingSchedule.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <li key={`${item.time}-${item.label}`} className="timeline-item">
                <div className="timeline-symbol" aria-hidden="true"><Icon size={22} strokeWidth={1.45} /></div>
                <div className="timeline-info">
                  <time className="timeline-time">{item.time}</time>
                  <h3>{item.label}</h3>
                  {item.detail && <p>{item.detail}</p>}
                </div>
                <span className="timeline-number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
