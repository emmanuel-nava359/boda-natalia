import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Gift, MapPin, Shirt, Church, Clock3, Heart } from 'lucide-react';
import PageHeading from '@/components/page-heading';
import EventTimeline from '@/components/event-timeline';
import { wedding } from '@/lib/wedding';
export const metadata: Metadata = { title: 'El evento' };

const weddingRegistryUrl = 'https://www.amazon.com.mx/wedding/guest-view/YVFKSBLWXG76';

export default function Event() {
  return (
    <>
      <div className="inner-banner"><PageHeading eyebrow="GUARDA LA FECHA" title="El evento" subtitle="Un día especial se vuelve inolvidable cuando lo compartimos con quienes queremos." /></div>
      <section className="page-container event-overview updated-event-overview">
        <div className="date-medallions" aria-label="Sábado 13 de febrero de 2027">
          <div className="date-medallion"><span>SÁBADO</span><strong>13</strong><small>DÍA</small></div>
          <div className="date-medallion"><span>MES</span><strong>02</strong><small>FEBRERO</small></div>
          <div className="date-medallion"><span>AÑO</span><strong>27</strong><small>2027</small></div>
          <p className="medallion-caption">FEBRERO · DOS MIL VEINTISIETE</p>
        </div>
        <div className="event-main">
          <p className="eyebrow">CELEBREMOS JUNTOS</p>
          <h2>Nuestro gran día</h2>
          <div className="event-detail-row"><Church/><p><strong>Ceremonia religiosa · {wedding.ceremonyTime}</strong><br/>{wedding.ceremonyPlace}</p></div>
          <div className="event-detail-row"><MapPin/><p><strong>Recepción · {wedding.receptionTime}</strong><br/>{wedding.venueName}<br/><span className="event-address">{wedding.venueAddress}</span></p></div>
          <div className="event-map-actions">
            <a className="button button-outline" href={wedding.ceremonyMapsUrl} target="_blank" rel="noopener noreferrer">Mapa de la iglesia <ArrowRight size={16}/></a>
            <a className="button button-dark" href={wedding.mapsUrl} target="_blank" rel="noopener noreferrer">Mapa de la recepción <ArrowRight size={16}/></a>
          </div>
        </div>
      </section>
      <EventTimeline />
      <section className="event-details-band"><div className="page-container">
        <div className="botanical-divider" aria-hidden="true"/>
        <p className="eyebrow">DETALLES QUE IMPORTAN</p>
        <h2 className="section-title">Todo lo que debes saber</h2>
        <div className="practical-cards">
          <article><div className="card-icon"><Clock3/></div><h3>Puntualidad</h3><p>La ceremonia religiosa comienza a las 4:00 p. m. Te sugerimos llegar con unos minutos de anticipación.</p></article>
          <article><div className="card-icon"><Shirt/></div><h3>Código de vestimenta</h3><p>{wedding.dressCode}</p></article>
          <article>
            <div className="card-icon"><Gift/></div>
            <h3>Mesa de regalos</h3>
            <p>Tu presencia es nuestro mejor regalo. Si deseas tener un detalle con nosotros, hemos preparado una lista de regalos con mucho cariño.</p>
            <a className="button button-outline" href={weddingRegistryUrl} target="_blank" rel="noopener noreferrer" aria-label="Ver mesa de regalos de Natalia y Emmanuel en Amazon México">
              Ver mesa de regalos <ArrowRight size={16} aria-hidden="true"/>
            </a>
          </article>
        </div>
        <div className="event-note"><Heart size={18}/><span>Nos encantará celebrar contigo cada uno de los momentos de este día tan especial.</span></div>
      </div></section>
      <div className="page-next"><Link href="/confirmacion" className="button button-dark">Confirmar asistencia <ArrowRight size={17}/></Link></div>
    </>
  );
}
