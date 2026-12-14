import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHeading from '@/components/page-heading';
import LoveGallery from '@/components/love-gallery';
import { getSelectedLovePhotos } from '@/lib/photographs';
export const metadata: Metadata = { title: 'Galería de nuestro amor' };

export default function LoveGalleryPage() {
  const photos = getSelectedLovePhotos();
  return (
    <>
      <div className="inner-banner"><PageHeading eyebrow="UN AMOR EN IMÁGENES" title="Galería de nuestro amor" subtitle="Hay momentos que no necesitan palabras: basta una fotografía para volver a sentirlos." /></div>
      <section className="love-gallery-section">
        <div className="page-container love-gallery-intro">
          <span className="small-snowflake" aria-hidden="true">✳</span>
          <p className="eyebrow">NATALIA & EMMANUEL</p>
          <h2>Instantes que guardamos <em>en el corazón</em></h2>
          <p>Un pequeño recorrido por nuestra historia, a través de las fotografías que más queremos.</p>
        </div>
        <div className="page-container"><LoveGallery photos={photos}/></div>
      </section>
      <div className="page-next"><Link className="button button-dark" href="/el-evento">Conoce nuestro gran día <ArrowRight size={17}/></Link></div>
    </>
  );
}
