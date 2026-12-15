/**
 * Google Sheets (Extensiones > Apps Script)
 * Web App -> Ejecutar como: Yo; Acceso: Cualquier persona.
 * Poner en Propiedades del script la clave RSVP_SHARED_SECRET.
 */
function doPost(e) {
  try {
    var request = JSON.parse(e.postData.contents || '{}');
    var expected = PropertiesService.getScriptProperties().getProperty('RSVP_SHARED_SECRET');
    if (!expected || request.secret !== expected) return reply_({ok:false,error:'Unauthorized'});

    var name = String(request.name || '').trim().replace(/\s+/g,' ').substring(0,120);
    var attendance = request.attendance;
    var companions = Number(request.guests);
    var companionNames = String(request.companionNames || '').trim().substring(0,550);
    var message = String(request.message || '').trim().substring(0,600);
    if (name.length < 2 || typeof attendance !== 'boolean' || !Number.isInteger(companions) || companions < 0 || companions > 10) {
      return reply_({ok:false,error:'Invalid data'});
    }
    if (!attendance) {companions = 0; companionNames = '';}

    // Evita inyección de fórmulas en celdas de Sheets al recibir texto libre.
    function safe_(str) {return /^[=+\-@]/.test(str) ? "'" + str : str;}
    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = spreadsheet.getSheetByName('Confirmaciones') || spreadsheet.insertSheet('Confirmaciones');
    var lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      if (sheet.getLastRow() === 0) sheet.appendRow(['Fecha y hora','Nombre','Respuesta','Acompañantes','Total de personas','Nombres de acompañantes','Mensaje']);
      var fingerprint = Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, JSON.stringify([name.toLowerCase(),attendance,companions,companionNames,message])));
      var cache = CacheService.getScriptCache();
      if (cache.get(fingerprint)) return reply_({ok:true,duplicate:true});
      sheet.appendRow([new Date(),safe_(name),attendance?'Sí':'No',companions,attendance?1+companions:0,safe_(companionNames),safe_(message)]);
      cache.put(fingerprint,'1',180);
    } finally {
      lock.releaseLock();
    }
    return reply_({ok:true});
  } catch (error) {
    console.error('RSVP error: '+error.message);
    return reply_({ok:false,error:'Internal error'});
  }
}
function reply_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
