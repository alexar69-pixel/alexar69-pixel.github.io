// ============================================================================
// GOOGLE APPS SCRIPT — BODA MAQUI & ALEX 2027
// Pega este código en: Hoja de cálculo de Google -> Extensiones -> Apps Script
// Después: Implementar -> Nueva implementación -> Aplicación web
//   - Ejecutar como: Yo (tu cuenta de Google)
//   - Quién tiene acceso: Cualquier usuario
// ============================================================================

var DRIVE_FOLDER_ID = '1F6XGTyXOsC2gkzGyc4vgpech0YUMIe31';

function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var data = JSON.parse(e.postData.contents);
  var now = new Date();

  if (data.type === 'rsvp') {
    var sheet = ss.getSheetByName('Confirmaciones') || ss.insertSheet('Confirmaciones');
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Fecha', 'Nombre', 'Asistencia', 'Tipo', 'Alergias / Dieta', 'Canción sugerida', 'Transporte', 'Invitado Principal']);
    } else {
      if (!sheet.getRange(1, 7).getValue()) {
        sheet.getRange(1, 7).setValue('Transporte');
      }
      if (!sheet.getRange(1, 8).getValue()) {
        sheet.getRange(1, 8).setValue('Invitado Principal');
      }
    }

    var attendanceLabel = data.attendance === 'yes' ? 'Sí' : (data.attendance === 'no' ? 'No' : (data.attendance || ''));
    var mainName = data.name || '';

    sheet.appendRow([
      now,
      mainName,
      attendanceLabel,
      'Principal',
      data.diet || '',
      data.song || '',
      data.transport || '',
      mainName
    ]);

    var companionsList = Array.isArray(data.companions)
      ? data.companions
      : (data.companions ? String(data.companions).split(',').map(function(s) { return s.trim(); }).filter(Boolean) : []);

    for (var c = 0; c < companionsList.length; c++) {
      sheet.appendRow([
        now,
        companionsList[c],
        attendanceLabel,
        'Acompañante',
        '',
        '',
        data.transport || '',
        mainName
      ]);
    }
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
  } else if (data.type === 'photo' && data.imageData) {
    var photoSheet = ss.getSheetByName('Fotos') || ss.insertSheet('Fotos');
    if (photoSheet.getLastRow() === 0) {
      photoSheet.appendRow(['Fecha', 'Autor', 'Pie de foto', 'FileId', 'URL']);
    }

    var base64 = data.imageData.split(',')[1] || data.imageData;
    var decoded = Utilities.base64Decode(base64);
    var safeAuthor = (data.author || 'invitado').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 30);
    var fileName = 'boda_' + Utilities.formatDate(now, 'Europe/Madrid', 'yyyyMMdd_HHmmss') + '_' + safeAuthor + '.jpg';
    var blob = Utilities.newBlob(decoded, 'image/jpeg', fileName);

    var folder = DriveApp.getFolderById(DRIVE_FOLDER_ID);
    var file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

    var fileId = file.getId();
    var publicUrl = 'https://lh3.googleusercontent.com/d/' + fileId + '=w800';

    photoSheet.appendRow([
      now,
      data.author || '',
      data.caption || '',
      fileId,
      publicUrl
    ]);
  }

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var gbSheet = ss.getSheetByName('Deseos');
  var photoSheet = ss.getSheetByName('Fotos');
  var messages = [];
  var photos = [];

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

  if (photoSheet && photoSheet.getLastRow() > 1) {
    var photoRows = photoSheet.getRange(2, 1, photoSheet.getLastRow() - 1, 5).getValues();
    for (var j = photoRows.length - 1; j >= 0; j--) {
      var pd = photoRows[j][0];
      var pDateLabel = pd instanceof Date ? Utilities.formatDate(pd, 'Europe/Madrid', 'dd/MM/yyyy HH:mm') : String(pd);
      photos.push({
        dateStr: pDateLabel,
        author: String(photoRows[j][1]),
        caption: String(photoRows[j][2]),
        dataUrl: String(photoRows[j][4])
      });
    }
  }

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', messages: messages, photos: photos }))
    .setMimeType(ContentService.MimeType.JSON);
}
