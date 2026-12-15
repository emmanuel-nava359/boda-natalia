'use client';
import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Heart, Images, X } from 'lucide-react';
import type { StoryChapter, StoryPhoto } from '@/lib/love-story';

type PhotoWithChapter = StoryPhoto & { chapter: string };

export default function LoveGallery({ chapters }: { chapters: StoryChapter[] }) {
  const photos = useMemo<PhotoWithChapter[]>(() => chapters.flatMap(ch => ch.photos.map(photo => ({...photo,chapter:ch.title}))), [chapters]);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (selected === null) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setSelected(null);
      if (event.key === 'ArrowRight') setSelected(current => current === null ? null : (current + 1) % photos.length);
      if (event.key === 'ArrowLeft') setSelected(current => current === null ? null : (current - 1 + photos.length) % photos.length);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected,photos.length]);

  if (!chapters.length) return <div className="love-empty">
    <Images size={43} strokeWidth={1.2}/>
    <h2>Una historia en fotografías</h2>
    <p>Pronto compartiremos nuestros momentos favoritos.</p>
    <small>Las fotografías de la historia van en public/Nat_Emma(1)/.</small>
  </div>;

  let seen = 0;
  return <>
    <div className="journey-story" aria-label="La historia de Natalia y Emmanuel en siete capítulos">
      {chapters.map((chapter,i) => {
        const start = seen;
        seen += chapter.photos.length;
        return <section className={`journey-chapter ${i%2 ? 'journey-chapter-reverse' : ''}`} id={chapter.id} key={chapter.id} aria-labelledby={`story-title-${chapter.id}`}>
          <div className="journey-chapter-narrative">
            <span className="journey-chapter-number" aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
            <span className="journey-eyebrow">{chapter.kicker}</span>
            <h3 id={`story-title-${chapter.id}`}>{chapter.title}</h3>
            <div className="journey-ornament" aria-hidden="true">❦</div>
            <p>{chapter.narrative}</p>
            <blockquote>{chapter.quote}</blockquote>
          </div>
          <div className={`journey-chapter-album journey-album-${chapter.id}`}>
            {chapter.photos.map((photo,j) => <button
              type="button" key={photo.file}
              className={`journey-picture journey-picture-${photo.shape}`}
              onClick={() => setSelected(start+j)}
              aria-label={`Ampliar fotografía: ${photo.caption}`}
            >
              <span className="journey-picture-mat">
                <span className="journey-picture-image"><Image src={photo.src} alt={photo.alt} fill priority={i===0&&j===0} sizes="(max-width: 720px) 86vw, (max-width: 1100px) 45vw, 32vw" /></span>
                <span className="journey-picture-caption">{photo.caption}</span>
              </span>
            </button>)}
          </div>
        </section>;
      })}
      <div className="journey-epilogue">
        <Heart size={22} strokeWidth={1.2}/>
        <p>El próximo capítulo lo escribiremos juntos.</p>
        <strong>Natalia <i>&amp;</i> Emmanuel</strong>
        <small>13 · 02 · 2027</small>
      </div>
    </div>
    {selected !== null && photos[selected] && <div className="love-lightbox" role="dialog" aria-modal="true" aria-label={`Fotografía ${selected+1} de ${photos.length}`} onClick={() => setSelected(null)}>
      <button type="button" className="lightbox-close" onClick={() => setSelected(null)} aria-label="Cerrar fotografía"><X size={24}/></button>
      <button type="button" className="lightbox-prev" onClick={event=>{event.stopPropagation();setSelected((selected-1+photos.length)%photos.length)}} aria-label="Fotografía anterior"><ChevronLeft size={28}/></button>
      <div className="lightbox-photo" onClick={event=>event.stopPropagation()}>
        <Image src={photos[selected].src} alt={photos[selected].alt} fill sizes="95vw" className="lightbox-image" priority/>
        <p>{photos[selected].caption} · {selected+1} / {photos.length}</p>
      </div>
      <button type="button" className="lightbox-next" onClick={event=>{event.stopPropagation();setSelected((selected+1)%photos.length)}} aria-label="Siguiente fotografía"><ChevronRight size={28}/></button>
    </div>}
  </>;
}
