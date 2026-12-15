import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Countdown from '@/components/countdown';

export const metadata: Metadata = { title: 'Nuestra invitación' };

/** El contenido de bienvenida solo aparece al abrir la invitación. */
export default function Invitacion() {
  return (
    <div className="invitation-interior">
      <section className="verse-intro" aria-label="Versículo sobre el amor">
        <div className="verse-intro-inner">
          <span className="verse-ornament" aria-hidden="true">❦</span>
          <p className="eyebrow">UN AMOR PARA TODA LA VIDA</p>
          <blockquote>“Las muchas aguas no podrán apagar el amor, ni lo ahogarán los ríos.”</blockquote>
          <p className="verse-citation">CANTARES 8:7 · REINA-VALERA 1909</p>
        </div>
      </section>
      <section className="countdown-panel">
        <p className="eyebrow eyebrow-light">CONTANDO LOS DÍAS</p>
        <h1>La magia está por comenzar</h1>
        <Countdown />
      </section>
      <section className="home-invite page-container">
        <div className="home-invite-ornament" aria-hidden="true">❦</div>
        <p className="eyebrow">UN DÍA PARA RECORDAR</p>
        <h2>Lo mejor de celebrar el amor<br />es <em>compartirlo contigo</em></h2>
        <p>Con mucha alegría te invitamos a acompañarnos en el inicio de nuestra nueva historia. Tu presencia hará que este día sea aún más especial.</p>
        <div className="home-actions">
          <Link className="button button-dark" href="/el-evento">Detalles del evento <ArrowRight size={16} /></Link>
          <Link className="button button-outline" href="/confirmacion">Confirmar asistencia</Link>
        </div>
      </section>
    </div>
  );
}
