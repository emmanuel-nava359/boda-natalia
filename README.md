# Natalia & Emmanuel · Invitación digital V7

Proyecto completo Next.js + React + TypeScript, conservando la estética azul empolvado, papel marfil, pétalos, carrusel y la línea del tiempo de 27 fotografías de la V6.

## Qué cambió en V7
- **Música de fondo:** «Moonlight», de Scott Buckley, piano y cuerdas, CC BY 4.0. **Se activa al pulsar «Abrir invitación»**, sin reproducción invasiva antes del clic.
- **Reproductor persistente:** no se reinicia al cambiar de páginas usando los enlaces de Next.js. Botón de pausa/reproducción en esquina inferior derecha; control de volumen en pantallas amplias (inicia al 38%). En la portada no aparece antes de abrir la invitación.
- **Crédito permanente:** aparece en el pie de las páginas interiores, con enlaces al autor y licencia.
- **Respetamos lo anterior:** no se cambiaron fotografías, narrativa, horarios, pétalos ni configuración de RSVP en Google Sheets.

## Importante sobre el MP3
Esta distribución contiene **el código completo pero NO contiene el archivo de audio**: el entorno no permitió descargar el MP3 original. Sin configuración, el reproductor intenta reproducir el **archivo original alojado en el sitio oficial de Scott Buckley**:

`https://www.scottbuckley.com.au/library/wp-content/uploads/2022/07/Moonlight.mp3`

El audio puede funcionar inmediatamente, pero esta modalidad depende de la disponibilidad y las políticas de acceso del servidor de Scott Buckley. **Para un funcionamiento fiable en Vercel, recomendamos la instalación local del MP3:**

1. Abre https://www.scottbuckley.com.au/library/moonlight/
2. Haz clic en **MP3 (Full Mix)** y descarga el archivo publicado por el compositor.
3. Colócalo en `public/audio/moonlight.mp3` (respetando el nombre).
4. Crea o actualiza `.env.local` en tu computadora con:

   `NEXT_PUBLIC_WEDDING_MUSIC_URL=/audio/moonlight.mp3`

5. En **Vercel → Proyecto boda-natalia → Settings → Environment Variables**, crea `NEXT_PUBLIC_WEDDING_MUSIC_URL` con valor `/audio/moonlight.mp3` para Production, y vuelve a desplegar el sitio.

Si el archivo no se encuentra, el reproductor informará que la música no está disponible. Consulta `public/audio/LEEME-MOONLIGHT.txt`.

## Atribución requerida

«Moonlight» por Scott Buckley, bajo licencia **Creative Commons Attribution 4.0 International (CC BY 4.0)**.
- Página y descarga oficial: https://www.scottbuckley.com.au/library/moonlight/
- Licencia: https://creativecommons.org/licenses/by/4.0/
- Créditos visibles en el footer. No alteramos la grabación.

## Fotos
El paquete contiene las 27 fotos de la línea del tiempo en `public/Nat_Emma(1)`. **No contiene `1.jpg`, `2.jpg`, `3.jpg`... del carrusel de portada**: cópialas de tu proyecto anterior. Consulta `ORDEN-DE-FOTOS.md` para el relato.

## Instalación y despliegue
1. **Haz copia de seguridad** de tu carpeta actual. Descomprime el ZIP y copia su contenido encima de la carpeta que ya tiene `.git`, conservando `.git` y las fotografías numéricas del carrusel.
2. En PowerShell: `npm install`, después `npm run dev`.
3. Abre `http://localhost:3000`: entra en la portada, presiona «Abrir invitación» y comprueba la reproducción; abre `/galeria`, `/el-evento` y ` /confirmacion` para revisar continuidad.
4. Para publicar tras comprobar: `git add -A`, `git commit -m "Agregar musica romantica a invitacion V7"`, `git push origin main`.

## Google Sheets y fotos de invitados
La conexión a Google Sheets de V5/V6 **continúa pendiente de activar** mediante `CONFIGURAR-GOOGLE-SHEETS.md`. No se han añadido claves ni credenciales. La carga de fotografías de los invitados requiere su configuración posterior en Supabase.

## Cambios técnicos
- `components/wedding-music.tsx`: reproductor y contexto global.
- `components/open-invitation.tsx`: componente cliente que arranca música con el clic de apertura.
- `components/site-chrome.tsx`: mantiene el reproductor montado al navegar.
- `app/music.css`: estilo del reproductor.
- `components/site-footer.tsx`: créditos.
- `.env.example` y `public/audio/LEEME-MOONLIGHT.txt`: configuración de audio local.

**Limitaciones de verificación:** se comprobaron sintaxis y referencias; la compilación completa debe probarse en el equipo del usuario. Este ZIP no ha modificado GitHub ni la página de Vercel.
