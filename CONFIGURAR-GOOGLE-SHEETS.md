# Confirmaciones con Google Sheets — boda de Natalia y Emmanuel

Esta alternativa es opcional y evita usar una base de datos para confirmar asistentes. **La lista no se muestra públicamente.**

## 1. Crear la hoja

1. Entra a [sheets.google.com](https://sheets.google.com) con la cuenta donde quieras guardar las confirmaciones.
2. Crea una hoja llamada **Boda Natalia y Emmanuel — Confirmaciones**. Mantén el acceso **Restringido** (no la compartas con «cualquier persona con el enlace»).
3. En la hoja, abre **Extensiones → Apps Script**.
4. Borra el código de ejemplo, pega todo el contenido de `google-sheets/Code.gs` y guarda.

## 2. Configurar un secreto privado

1. En Apps Script, abre **Configuración del proyecto → Propiedades de secuencia de comandos**.
2. Crea una propiedad con el nombre exacto `RSVP_SHARED_SECRET` y un valor largo y aleatorio, por ejemplo generado en PowerShell con:

   ```powershell
   [guid]::NewGuid().ToString('N')
   ```

3. No publiques ese valor ni lo subas a GitHub. Se utilizará también en Vercel.

## 3. Publicar el Apps Script

1. En Apps Script, selecciona **Implementar → Nueva implementación → Aplicación web**.
2. Selecciona **Ejecutar como: Yo**.
3. En **Quién tiene acceso**, selecciona **Cualquier persona**, para permitir que los invitados confirmen sin una cuenta de Google. Si tu cuenta institucional no lo permite, utiliza una cuenta personal o Google Forms.
4. Autoriza los permisos solicitados y copia la URL que termina en `/exec`. No uses la URL `/dev`.

> Aunque el script permite recibir solicitudes anónimas, exige el secreto privado antes de escribir en la hoja. Comparte el sitio de la boda, no el enlace del script. Si detectas abuso, cambia el secreto y actualiza ambos lados; podemos añadir CAPTCHA o códigos por invitación más adelante.

## 4. Configurar Vercel

En **Vercel → boda-natalia → Settings → Environment Variables** agrega estas dos variables a Production (y Preview si quieres probarla allí):

- `RSVP_SHEETS_WEBAPP_URL` = la URL `/exec` del paso 3.
- `RSVP_SHEETS_SECRET` = exactamente el mismo secreto que pusiste en Apps Script.

Mantén las variables de secreto fuera de GitHub. Después de guardar, **redepliega** la última versión desde Deployments, o sube un nuevo commit.

## 5. Probar

1. Entra a `https://boda-natalia.vercel.app/confirmacion`.
2. Confirma un registro de prueba con un nombre claramente identificado, por ejemplo `PRUEBA - Natalia`.
3. Abre tu hoja de cálculo y busca la pestaña `Confirmaciones`, creada automáticamente con estas columnas:
   - Fecha y hora
   - Nombre
   - Respuesta
   - Acompañantes
   - Total de personas
   - Nombres de acompañantes
   - Mensaje
4. Comprueba que el registro aparezca. Elimina la fila de prueba si todo funciona.

Si el formulario dice **Modo de vista previa**, falta alguna variable de entorno o debes redeplegar. Si muestra error al enviar, revisa la URL `/exec`, el secreto y los permisos de la implementación.

## Resumen opcional de asistentes

Puedes crear otra pestaña llamada `Resumen` con:

- Total de personas confirmadas: `=SUM(Confirmaciones!E2:E)`
- Respuestas afirmativas: `=COUNTIF(Confirmaciones!C2:C,"Sí")`
- Respuestas negativas: `=COUNTIF(Confirmaciones!C2:C,"No")`

Los separadores de fórmulas pueden variar según la configuración regional de tu hoja.

## Protección de datos

No hagas pública la hoja. Permite acceso solo a quienes organicen la boda. No recolectamos números telefónicos ni correos porque no son necesarios para esta primera versión. Si se necesita controlar cupos por invitación, podemos incorporar códigos únicos en una segunda etapa.

## Sobre la galería de fotos de invitados

Esta conexión a Sheets aplica solamente a **confirmaciones de asistencia**. La subida de fotos de los invitados sigue preparada para conectarse a Supabase Storage en otra etapa.
