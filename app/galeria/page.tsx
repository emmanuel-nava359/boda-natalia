import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHeading from '@/components/page-heading';
import LoveGallery from '@/components/love-gallery';
import { getLoveStoryChapters } from '@/lib/love-story';

export const metadata: Metadata = { title: 'Galería de nuestro amor' };

export default function LoveGalleryPage() {
  const chapters = getLoveStoryChapters();
  const total = chapters.reduce((n, chapter) => n + chapter.photos.length, 0);
  return <>
    <div className="inner-banner">
      <PageHeading eyebrow="UN AMOR EN IMÁGENES" title="Galería de nuestro amor" subtitle="Siete capítulos. Un mismo camino. Una historia que todavía estamos escribiendo."/>
    </div>
    <section className="love-gallery-section journey-gallery-section">
      <div className="page-container journey-introduction">
        <span className="small-snowflake" aria-hidden="true">❦</span>
        <p className="eyebrow">NATALIA &amp; EMMANUEL</p>
        <h2>Así ha florecido <em>nuestro amor</em></h2>
        <p>Entre primeras sonrisas, pequeños planes, viajes, familia y sueños compartidos, descubrimos que la parte más hermosa de cada recuerdo es haberlo vivido juntos.</p>
        {total>0 && <span className="journey-intro-hint">Desliza para descubrir nuestra historia · Toca las fotografías para ampliarlas</span>}
      </div>
      <div className="page-container"><LoveGallery chapters={chapters}/></div>
    </section>
    <div className="page-next"><Link className="button button-dark" href="/el-evento">Conoce nuestro gran día <ArrowRight size={17}/></Link></div>
  </>;
}
