import Link from 'next/link';
import {wedding} from '@/lib/wedding';
export default function SiteFooter(){return <footer className="footer">
  <span className="footer-star" aria-hidden="true">✳</span>
  <p className="footer-script">Natalia & Emmanuel</p>
  <p>{wedding.dateLabel} · Chiautla, México</p>
  <Link href="/recuerdos">Un espacio para nuestros recuerdos</Link>
  <p className="music-credit">Música: <a href="https://pixabay.com/music/wedding-inspiring-romantic-piano-155906/" target="_blank" rel="noopener noreferrer">“Inspiring Romantic Piano” · PaulYudin</a> · <a href="https://pixabay.com/service/license-summary/" target="_blank" rel="noopener noreferrer">Licencia de Contenido de Pixabay</a>.</p>
 </footer>}
