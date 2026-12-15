import Link from 'next/link';
import {wedding} from '@/lib/wedding';
export default function SiteFooter(){return <footer className="footer">
  <span className="footer-star" aria-hidden="true">✳</span>
  <p className="footer-script">Natalia & Emmanuel</p>
  <p>{wedding.dateLabel} · Chiautla, México</p>
  <Link href="/recuerdos">Un espacio para nuestros recuerdos</Link>
  <p className="music-credit">Música: <a href="https://www.scottbuckley.com.au/library/moonlight/" target="_blank" rel="noopener noreferrer">“Moonlight” · Scott Buckley</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> · Sin modificaciones.</p>
 </footer>}
