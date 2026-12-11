const SHEET_NAME = 'Leads';
const OWNER_EMAIL = 'ClothingReckkles@gmail.com';

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet();
    const now = new Date();
    const date = Utilities.formatDate(now, Session.getScriptTimeZone(), 'yyyy-MM-dd');
    const time = Utilities.formatDate(now, Session.getScriptTimeZone(), 'HH:mm:ss');

    if (payload.action === 'callback') {
      sheet.appendRow([
        date, time, payload.name || '', payload.mobile || '', '',
        'Callback Request', 'Quick Callback', 'Please call this customer',
        payload.website ? 'HONEYPOT' : 'Website'
      ]);
      MailApp.sendEmail({
        to: OWNER_EMAIL,
        subject: 'New callback request - Reckkless Clothing',
        body: [
          'New callback request',
          'Name: ' + (payload.name || ''),
          'Mobile: ' + (payload.mobile || ''),
          'Date: ' + date,
          'Time: ' + time
        ].join('\n')
      });
    } else {
      sheet.appendRow([
        date, time, payload.name || '', payload.mobile || '', payload.email || '',
        payload.subject || '', payload.inquiryType || 'General Question',
        payload.message || '', payload.website ? 'HONEYPOT' : 'Website'
      ]);
      MailApp.sendEmail({
        to: OWNER_EMAIL,
        subject: 'New website inquiry - ' + (payload.inquiryType || 'General Question'),
        body: [
          'New inquiry from Reckkless Clothing website',
          'Date: ' + date,
          'Time: ' + time,
          'Name: ' + (payload.name || ''),
          'Mobile: ' + (payload.mobile || ''),
          'Email: ' + (payload.email || ''),
          'Subject: ' + (payload.subject || ''),
          'Inquiry type: ' + (payload.inquiryType || ''),
          'Message: ' + (payload.message || '')
        ].join('\n')
      });
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: error.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput('Reckkless Clothing lead endpoint is active.')
    .setMimeType(ContentService.MimeType.TEXT);
}

function getOrCreateSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      'Date', 'Time', 'Name', 'Mobile Number', 'Email',
      'Subject', 'Inquiry Type', 'Message', 'Source'
    ]);
  }
  return sheet;
}
