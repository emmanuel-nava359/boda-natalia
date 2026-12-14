'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';

/** En la portada ocultamos el menú y el pie; tras abrir, mostramos ambos. */
export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isCover = pathname === '/';

  return (
    <>
      {!isCover && <SiteHeader />}
      <main id="contenido">{children}</main>
      {!isCover && <SiteFooter />}
    </>
  );
}
