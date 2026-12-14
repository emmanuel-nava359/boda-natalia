import Link from 'next/link';
import { Heart, MailOpen, MapPin } from 'lucide-react';
import PhotoCarousel from '@/components/photo-carousel';
import Ornament from '@/components/ornament';
import { getCouplePhotos } from '@/lib/photographs';
import { wedding } from '@/lib/wedding';

/** Cubierta de la invitación: sin navegación ni contenido del interior. */
export default function Home() {
  const photos = getCouplePhotos();
  return (
    <div className="cover-home">
      <section className="home-hero" aria-label="Portada de la invitación de Natalia y Emmanuel">
        <div className="hero-copy">
          <p className="eyebrow">TENEMOS ALGO HERMOSO QUE CELEBRAR</p>
          <p className="hero-kicker">Con mucha ilusión anunciamos</p>
          <h1 className="hero-names"><span>{wedding.brideFirstName}</span><b>&amp;</b><span>{wedding.groomFirstName}</span></h1>
          <Ornament />
          <p className="hero-subtitle">Nuestra boda</p>
          <p className="hero-date">13 <span>·</span> 02 <span>·</span> 2027</p>
          <p className="hero-place"><MapPin size={15} /> Chiautla, Estado de México</p>
          <span className="hero-bottom-caption">HECHO CON AMOR, PARA TI</span>
        </div>
        <div className="hero-portrait">
          <div className="photo-edge"><PhotoCarousel photos={photos} /></div>
          <span className="hero-photo-caption">UN AMOR PARA SIEMPRE <Heart size={12} fill="currentColor" /></span>
        </div>
        <Link className="cover-open" href="/invitacion" aria-label="Abrir la invitación de Natalia y Emmanuel">
          <span className="cover-open-seal"><MailOpen size={23} strokeWidth={1.5} /></span>
          <span className="cover-open-label">Abrir nuestra invitación</span>
          <span aria-hidden="true" className="cover-open-arrow">↗</span>
        </Link>
      </section>
    </div>
  );
}
