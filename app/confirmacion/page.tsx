import type {Metadata} from 'next';
import PageHeading from '@/components/page-heading';
import RSVPForm from '@/components/rsvp-form';
export const metadata:Metadata={title:'Confirmación'};
export const dynamic='force-dynamic';
export default function Confirmation(){
 const connectedToSheets=Boolean(process.env.RSVP_SHEETS_WEBAPP_URL && process.env.RSVP_SHEETS_SECRET);
 const connectedToSupabase=Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
 const provider=connectedToSheets?'sheets':connectedToSupabase?'supabase':'none';
 return <>
  <div className="inner-banner"><PageHeading eyebrow="QUEREMOS COMPARTIRLO CONTIGO" title="Confirma tu asistencia" subtitle="Será una alegría saber si podemos contar contigo para este día."/></div>
  <section className="page-container form-wrapper"><RSVPForm connected={provider!=='none'} provider={provider}/></section>
 </>;
}
