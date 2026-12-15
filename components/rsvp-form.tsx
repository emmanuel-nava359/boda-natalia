'use client';
import {useState,type FormEvent} from 'react';
import {Send,Info,CheckCircle2,Users} from 'lucide-react';

export default function RSVPForm({connected,provider}:{connected:boolean,provider:'sheets'|'supabase'|'none'}){
 const [name,setName]=useState('');
 const [attending,setAttending]=useState('yes');
 const [guests,setGuests]=useState('0');
 const [companionNames,setCompanionNames]=useState('');
 const [message,setMessage]=useState('');
 const [busy,setBusy]=useState(false);
 const [feedback,setFeedback]=useState('');
 const [success,setSuccess]=useState(false);
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setFeedback('');setBusy(true);setSuccess(false);
  const form=e.currentTarget;
  try{
    const res=await fetch('/api/rsvp',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({name,attendance:attending==='yes',guests:attending==='yes'?Number(guests):0,companionNames:attending==='yes'?companionNames:'',message,website:(form.elements.namedItem('website') as HTMLInputElement)?.value||''})
    });
    const data=await res.json();
    if(!res.ok)throw new Error(data.error||'No fue posible enviar tu respuesta.');
    setSuccess(true);setFeedback('¡Gracias! Tu respuesta quedó registrada.');
    setName('');setMessage('');setGuests('0');setCompanionNames('');setAttending('yes');
  }catch(error){setFeedback(error instanceof Error?error.message:'Ocurrió un error.');}
  finally{setBusy(false);}
 }
 return <div className="rsvp-shell">
  <div className="rsvp-intro">
    <span className="small-snowflake">✳</span>
    <h2>¿Nos acompañas?</h2>
    <p>Nos encantará saber si estarás presente en este día tan especial. Confirma tu asistencia y déjanos unas palabras si lo deseas.</p>
  </div>
  {!connected&&<div className="setup-notice" role="status"><Info size={19}/><span><strong>Modo de vista previa:</strong> puedes conocer el formulario, pero todavía no guarda confirmaciones. Actívalo conectando la hoja de Google Sheets.</span></div>}
  <form onSubmit={submit} className="wedding-form">
    <label>Nombre y apellido
      <input value={name} onChange={e=>setName(e.target.value)} maxLength={120} minLength={2} required placeholder="Tu nombre completo" autoComplete="name"/>
    </label>
    <fieldset><legend>¿Podrás acompañarnos?</legend>
      <label className="radio-label"><input type="radio" name="attending" value="yes" checked={attending==='yes'} onChange={()=>setAttending('yes')}/> Sí, ¡ahí estaré!</label>
      <label className="radio-label"><input type="radio" name="attending" value="no" checked={attending==='no'} onChange={()=>setAttending('no')}/> Lo siento, no podré asistir</label>
    </fieldset>
    {attending==='yes'&&<>
      <label>¿Cuántas personas te acompañarán? <span className="field-hint">(sin contarte a ti)</span>
        <select value={guests} onChange={e=>{setGuests(e.target.value);if(e.target.value==='0')setCompanionNames('');}}>
          {Array.from({length:11},(_,i)=><option key={i} value={i}>{i}</option>)}
        </select>
      </label>
      {Number(guests)>0&&<label>Nombre de tus acompañantes <span className="field-hint">(opcional)</span>
        <textarea rows={3} maxLength={550} value={companionNames} onChange={e=>setCompanionNames(e.target.value)} placeholder="Un nombre por línea, si es posible"/>
      </label>}
      <div className="rsvp-total"><Users size={18}/><span>Estás confirmando por <strong>{1+Number(guests)} {1+Number(guests)===1?'persona':'personas'}</strong></span></div>
    </>}
    <label>Un mensaje para Natalia y Emmanuel <span className="field-hint">(opcional)</span>
      <textarea rows={4} maxLength={600} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tus buenos deseos..."/>
    </label>
    <label className="honeypot" aria-hidden="true">Sitio web<input type="text" name="website" tabIndex={-1} autoComplete="off"/></label>
    <button className="button button-dark form-button" type="submit" disabled={!connected||busy}>
      {busy?'Enviando...':'Enviar confirmación'} <Send size={16}/>
    </button>
    {feedback&&<p className={`form-feedback ${success?'form-success':''}`} role="status">{success&&<CheckCircle2 size={18}/>} {feedback}</p>}
  </form>
  {provider==='sheets'&&<p className="rsvp-privacy-note">Tus datos se utilizarán exclusivamente para organizar esta celebración; la lista de invitados es privada.</p>}
 </div>;
}
