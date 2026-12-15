'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { WeddingMusicControl, WeddingMusicProvider, useWeddingMusic } from '@/components/wedding-music';

/** En la portada ocultamos el menú y el pie; tras abrir, mostramos ambos. */
function MusicControlOnRoute({ isCover }: { isCover: boolean }) {
  const { wasActivated } = useWeddingMusic();
  return !isCover || wasActivated ? <WeddingMusicControl /> : null;
}

export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isCover = pathname === '/';

  return (
    <WeddingMusicProvider>
      {!isCover && <SiteHeader />}
      <main id="contenido">{children}</main>
      {!isCover && <SiteFooter />}
      <MusicControlOnRoute isCover={isCover} />
    </WeddingMusicProvider>
  );
}
