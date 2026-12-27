// ============================================================================
// GOOGLE APPS SCRIPT — BODA MAQUI & ALEX 2027
// Pega este código en: Hoja de cálculo de Google -> Extensiones -> Apps Script
// Después: Implementar -> Nueva implementación -> Aplicación web
//   - Ejecutar como: Yo (tu cuenta de Google)
//   - Quién tiene acceso: Cualquier usuario
// ============================================================================

function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var data = JSON.parse(e.postData.contents);
  var now = new Date();

  if (data.type === 'rsvp') {
    var sheet = ss.getSheetByName('Confirmaciones') || ss.insertSheet('Confirmaciones');
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Fecha', 'Nombre', 'Email', 'Acompañantes', 'Alergias / Dieta', 'Canción sugerida']);
    }
    sheet.appendRow([
      now,
      data.name || '',
      data.email || '',
      data.plusone || '0',
      data.diet || '',
      data.song || ''
    ]);
  } else if (data.type === 'guestbook') {
    var gbSheet = ss.getSheetByName('Deseos') || ss.insertSheet('Deseos');
    if (gbSheet.getLastRow() === 0) {
      gbSheet.appendRow(['Fecha', 'Autor', 'Mensaje']);
    }
    gbSheet.appendRow([
      now,
      data.author || '',
      data.text || ''
    ]);
  }

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var gbSheet = ss.getSheetByName('Deseos');
  var messages = [];

  if (gbSheet && gbSheet.getLastRow() > 1) {
    var rows = gbSheet.getRange(2, 1, gbSheet.getLastRow() - 1, 3).getValues();
    for (var i = rows.length - 1; i >= 0; i--) {
      var d = rows[i][0];
      var dateLabel = d instanceof Date ? Utilities.formatDate(d, 'Europe/Madrid', 'dd/MM/yyyy HH:mm') : String(d);
      messages.push({
        date: dateLabel,
        author: String(rows[i][1]),
        text: String(rows[i][2])
      });
    }
  }

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', messages: messages }))
    .setMimeType(ContentService.MimeType.JSON);
}
