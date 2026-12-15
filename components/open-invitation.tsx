'use client';

import Link from 'next/link';
import { useWeddingMusic } from '@/components/wedding-music';

/** El gesto del invitado habilita la música antes de la navegación. */
export default function OpenInvitation() {
  const { start } = useWeddingMusic();
  return (
    <Link
      className="cover-open"
      href="/invitacion"
      onClick={start}
      aria-label="Abrir la invitación de Natalia y Emmanuel con música"
    >
      <span className="cover-open-seal" aria-hidden="true">N <i>&amp;</i> E</span>
      <span className="cover-open-text">
        <span className="cover-open-caption">Una invitación para ti</span>
        <span className="cover-open-label">Abrir invitación</span>
      </span>
      <span aria-hidden="true" className="cover-open-arrow">✦</span>
    </Link>
  );
}
