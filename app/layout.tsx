import type { Metadata } from 'next';
import './globals.css';
import './cover.css';
import './music.css';
import SiteChrome from '@/components/site-chrome';
import { wedding } from '@/lib/wedding';

export const metadata: Metadata = {
  title: { default: 'Natalia & Emmanuel · Nuestra boda', template: '%s | Natalia & Emmanuel' },
  description: `Invitación para celebrar la boda de ${wedding.bride} y ${wedding.groom} el ${wedding.dateLabel} en Chiautla, México.`,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body><SiteChrome>{children}</SiteChrome></body>
    </html>
  );
}
