import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHeading from '@/components/page-heading';
import GuestGallery from '@/components/guest-gallery';
export const metadata: Metadata = { title: 'Recuerdos de los invitados' };
export default function Memories() {
  const connected = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY && process.env.PHOTO_UPLOAD_ACCESS_CODE);
  return <>
    <div className="inner-banner"><PageHeading eyebrow="RECUERDOS COMPARTIDOS" title="Nuestros recuerdos" subtitle="Las fotos de nuestros invitados también serán parte de esta historia."/></div>
    <section className="page-container guest-gallery-teaser"><p>¿Quieres ver nuestras fotografías favoritas como pareja?</p><Link href="/galeria" className="text-action">Visita la galería de nuestro amor <ArrowRight size={17}/></Link></section>
    <GuestGallery connected={connected}/>
  </>;
}
