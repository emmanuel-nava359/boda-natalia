'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Heart, Images, X } from 'lucide-react';
import type { CouplePhoto } from '@/lib/photographs';

export default function LoveGallery({ photos }: { photos: CouplePhoto[] }) {
  const [selected, setSelected] = useState<number | null>(null);
  useEffect(() => {
    if (selected === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setSelected(null);
      if (event.key === 'ArrowRight') setSelected(i => i === null ? null : (i + 1) % photos.length);
      if (event.key === 'ArrowLeft') setSelected(i => i === null ? null : (i - 1 + photos.length) % photos.length);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = prevOverflow; document.removeEventListener('keydown', onKeyDown); };
  }, [selected, photos.length]);

  if (photos.length === 0) {
    return (
      <div className="love-empty">
        <Images size={42} strokeWidth={1.2} />
        <h2>Una historia en fotografías</h2>
        <p>Pronto compartiremos nuestros momentos favoritos.</p>
        <small>Agrega las imágenes select_1.jpg a select_13.jpg en public/Nat_Emma(1).</small>
      </div>
    );
  }

  return (
    <>
      <div className="love-grid" aria-label="Galería fotográfica de Natalia y Emmanuel">
        {photos.map((photo, i) => (
          <button
            type="button" key={photo.src}
            className={`love-polaroid love-polaroid-${i % 5}`}
            onClick={() => setSelected(i)}
            aria-label={`Ampliar fotografía ${i + 1} de ${photos.length}`}
          >
            <span className="love-photo-frame"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 84vw, (max-width: 1050px) 43vw, 29vw" /></span>
            <span className="love-photo-caption"><Heart size={14} strokeWidth={1.4}/> Nuestro momento {String(i+1).padStart(2, '0')}</span>
          </button>
        ))}
      </div>
      {selected !== null && (
        <div className="love-lightbox" role="dialog" aria-modal="true" aria-label={`Fotografía ${selected + 1} de ${photos.length}`} onClick={() => setSelected(null)}>
          <button type="button" className="lightbox-close" aria-label="Cerrar fotografía" onClick={() => setSelected(null)}><X size={23}/></button>
          <button type="button" className="lightbox-prev" aria-label="Fotografía anterior" onClick={event => {event.stopPropagation();setSelected((selected - 1 + photos.length) % photos.length)}}><ChevronLeft size={28}/></button>
          <div className="lightbox-photo" onClick={event => event.stopPropagation()}>
            <Image src={photos[selected].src} alt={photos[selected].alt} fill sizes="95vw" priority className="lightbox-image" />
            <p>{selected+1} / {photos.length}</p>
          </div>
          <button type="button" className="lightbox-next" aria-label="Siguiente fotografía" onClick={event => {event.stopPropagation();setSelected((selected + 1) % photos.length)}}><ChevronRight size={28}/></button>
        </div>
      )}
    </>
  );
}
