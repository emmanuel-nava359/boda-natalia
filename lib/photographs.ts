import 'server-only';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export type CouplePhoto = { index: number; src: string; alt: string };

const ROOT = join(process.cwd(), 'public', 'Nat_Emma(1)');
const FORMATS = '(?:jpg|jpeg|png|webp)';

function readPhotos(prefix: '' | 'select_'): CouplePhoto[] {
  if (!existsSync(ROOT)) return [];
  const pattern = new RegExp(`^${prefix}(\\d+)\\.${FORMATS}$`, 'i');
  const valid = readdirSync(ROOT)
    .map(name => ({ name, match: name.match(pattern) }))
    .filter((value): value is { name: string; match: RegExpMatchArray } => Boolean(value.match))
    .sort((a, b) => Number(a.match[1]) - Number(b.match[1]));
  return valid.map(({ name, match }) => {
    const index = Number(match[1]);
    return {
      index,
      src: `/Nat_Emma(1)/${encodeURIComponent(name)}`,
      alt: prefix ? `Natalia y Emmanuel, momento especial ${index}` : `Natalia y Emmanuel, fotografía ${index}`,
    };
  });
}

/** Solo 1.jpg, 2.jpg, 3.jpg… para el carrusel automático. */
export function getCouplePhotos(): CouplePhoto[] {
  return readPhotos('');
}

/** Solo select_1.jpg…select_13.jpg (o más) para la galería del amor. */
export function getSelectedLovePhotos(): CouplePhoto[] {
  return readPhotos('select_');
}
