import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase-admin';

export const runtime = 'nodejs';
const json = (data:object, status=200) => NextResponse.json(data, {status, headers:{'Cache-Control':'no-store'}});

/** Nunca se envían los secretos de Google Apps Script al navegador. */
export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > 12_000) return json({error:'El formulario es demasiado largo.'},413);
  let body:Record<string,unknown>;
  try { body = await request.json(); }
  catch { return json({error:'No pudimos leer la confirmación.'},400); }

  // Campo oculto para filtrar envíos automatizados sencillos.
  if (String(body.website ?? '').trim()) return json({ok:true});
  const name=String(body.name ?? '').trim().replace(/\s+/g,' ').slice(0,120);
  const attendance=body.attendance;
  const guests=Number(body.guests);
  const companionNames=String(body.companionNames ?? '').trim().slice(0,550);
  const message=String(body.message ?? '').trim().slice(0,600);
  if(name.length<2 || typeof attendance !== 'boolean' || !Number.isInteger(guests)
    || guests<0 || guests>10 || (!attendance && guests!==0)) {
    return json({error:'Revisa tu nombre y el número de acompañantes.'},400);
  }
  const row = {name,attendance,guests: attendance?guests:0,companionNames:attendance?companionNames:'',message};

  const sheetsUrl=process.env.RSVP_SHEETS_WEBAPP_URL;
  const sheetsSecret=process.env.RSVP_SHEETS_SECRET;
  if(sheetsUrl && sheetsSecret) {
    try {
      const url = new URL(sheetsUrl);
      if(url.protocol !== 'https:' || url.hostname !== 'script.google.com' || !url.pathname.endsWith('/exec')){
        return json({error:'La conexión a la hoja de invitados no está configurada correctamente.'},503);
      }
      const response=await fetch(url.toString(),{
        method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},
        body:JSON.stringify({...row,secret:sheetsSecret}),
        redirect:'follow',cache:'no-store',signal:AbortSignal.timeout(18_000),
      });
      const data:unknown=await response.json();
      if(!response.ok || !data || typeof data!=='object' || !('ok' in data) || data.ok!==true){
        throw new Error('Sheets no confirmó el registro');
      }
      return json({ok:true});
    } catch {
      return json({error:'No pudimos registrar tu respuesta. Inténtalo nuevamente.'},502);
    }
  }

  // Compatibilidad opcional con Supabase para proyectos ya conectados.
  const db=getSupabaseAdmin();
  if(!db) return json({error:'Todavía no se ha activado la recepción de confirmaciones.'},503);
  const {error}=await db.from('wedding_rsvps').insert({
    guest_name:row.name, attending:row.attendance,companions:row.guests,
    message:[row.companionNames ? `Acompañantes: ${row.companionNames}` : '',row.message].filter(Boolean).join('\n'),
  });
  if(error) return json({error:'No pudimos registrar tu respuesta. Inténtalo nuevamente.'},500);
  return json({ok:true});
}
