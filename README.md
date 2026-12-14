# Invitación Natalia & Emmanuel · Proyecto Next.js completo

**Boda:** sábado 13 de febrero de 2027. Proyecto independiente del MVP de QFR.

## Qué trae este paquete

- Portada **sin barra de navegación ni pie de página**, con fondo marfil y azul cielo texturizados, adornos florales grandes, tipografías y carrusel automático.
- Botón al pie de la portada que abre **`/invitacion`** (bienvenida, contador y mensaje).
- Nuestra historia y nombres de sus padres.
- Nueva **`/galeria`**: 13 fotografías con aspecto de Polaroid y visor ampliado.
- **`/el-evento`**: fecha en medallones, ceremonia, recepción, itinerario definitivo con nueve momentos, mapas y código de vestimenta.
- **`/confirmacion`**: formulario preparado para Supabase; indica claramente que no está activo mientras no exista la conexión.
- **`/recuerdos`**: galería colaborativa preparada para Supabase, separada de las 13 fotos de los novios.
- Decoración y texturas incluidas en `public/floral/` y `public/texturas/`.
- **Carpeta de fotos vacía**, tal como se solicitó: `public/Nat_Emma(1)/`.

## Fotos: solo agrega archivos, sin editar código

Dentro de `public/Nat_Emma(1)/`:

### Carrusel de portada

`1.jpg`, `2.jpg`, `3.jpg`, `4.webp`, `5.png`… cuantos quieras, numerados sin prefijos. Automático cada 5,6 segundos, fundido suave.

### Galería del amor (distinta del carrusel)

`select_1.jpg`, `select_2.jpg`, …, `select_13.jpg`. También acepta `.jpeg`, `.png`, `.webp`. Se ordenan automáticamente por número. Puedes añadir más después, por ejemplo `select_14.jpg`.

Nota: usa **un único archivo por número** (no `1.jpg` y `1.png` a la vez). Si la carpeta está vacía, cada sección muestra un mensaje elegante de espera y la aplicación no falla.

## Cómo reemplazar tu proyecto actual sin perder GitHub

1. Guarda una **copia de seguridad** del proyecto actual.
2. Descomprime este ZIP en una carpeta aparte.
3. Copia **todo el contenido** de esa carpeta al proyecto existente, sustituyendo archivos. **Conserva la carpeta oculta `.git` del proyecto antiguo** y no copies su `node_modules`, `.next` ni `.env*` desde ninguna otra carpeta.
4. **Importante:** al copiar el proyecto nuevo encima del anterior, una carpeta vacía no borra archivos viejos. Si quieres reemplazar todas las fotografías, elimina primero los archivos antiguos dentro de `public/Nat_Emma(1)/` y luego copia tus nuevas imágenes numeradas y `select_`.
5. Abre PowerShell en la raíz donde está `package.json`, ejecuta:

   ```powershell
   npm install
   npm run dev
   ```

6. Abre `http://localhost:3000`. Revisa portada, /invitacion, /galeria, /el-evento y el menú en móvil.
7. Si todo te gusta, publica:

   ```powershell
   git add -A
   git commit -m "Actualizar invitacion completa con galeria y cronograma"
   git push origin main
   ```

Vercel volverá a construir automáticamente si ya está conectado al repositorio. **No necesitas crear otro proyecto en Vercel.**

## Cronograma definitivo (fuente: imágenes enviadas)

- 4:00 p. m. — Ceremonia religiosa · Iglesia de San Andrés Chiautla
- 5:30 p. m. — Recepción · El Mesón de San Pablo
- 6:00 p. m. — Ceremonia civil
- 6:35 p. m. — Banquete y rondalla
- 7:35 p. m. — Brindis y vals
- 8:00 p. m. — ¡Comienza el baile! · Música en vivo
- 10:00 p. m. — Corte del pastel
- 11:15 p. m. — Batucada
- 1:00 a. m. (domingo 14) — Despedida

## Base de datos (para más adelante)

Supabase no queda conectada automáticamente. Para activarla necesitas un **proyecto Supabase exclusivo para la boda** y sus variables de entorno en Vercel, siguiendo `supabase/schema.sql` y `.env.example`.

**Nunca subas tus claves a GitHub**. Los formularios aparecen en modo vista previa si no hay conexión; no se almacenan respuestas ni fotografías en ese estado. Antes de abrir cargas públicas agrega controles antispam, un sistema de aprobación y límites de uso.

## Archivos más útiles

| Qué cambiar | Archivo |
|---|---|
| Novios, padres, evento y cronograma | `lib/wedding.ts` |
| Foto principal y fotos `select_` | `public/Nat_Emma(1)/` |
| Detección automática de imágenes | `lib/photographs.ts` |
| Portada y texturas | `app/cover.css` |
| Galería romántica | `app/galeria/page.tsx`, `components/love-gallery.tsx` |
| Cronograma y mapa | `app/el-evento/page.tsx`, `components/event-timeline.tsx` |
| Navegación | `components/site-header.tsx` |
| Estilos generales | `app/globals.css` |

Las imágenes de los novios quedan fuera del ZIP por decisión del usuario. Incluimos solamente ilustraciones florales y texturas utilizadas por la invitación.
