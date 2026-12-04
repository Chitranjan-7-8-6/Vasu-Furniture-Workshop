// Google Sheet के अंदर: Extensions > Apps Script में यह पूरा कोड चिपकाएँ।
// फिर Project Settings > Script properties में ADMIN_ID और ADMIN_PASS डालें (ये साइट के कोड में नहीं होते)।
// फिर Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone > Deploy। मिला /exec लिंक js/script.js में डालें।

const HEAD = ['समय','नाम','फ़ोन','शहर/गाँव','काम','विवरण','स्थिति','नोट'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName('Quotes') || ss.insertSheet('Quotes');
  if (sh.getLastRow() === 0) { sh.appendRow(HEAD); sh.setFrozenRows(1); }
  return sh;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clean_(v) {
  v = String(v || '').trim().slice(0, 500);
  return /^[=+\-@]/.test(v) ? "'" + v : v;   // Sheet formula injection से बचाव
}
function isAdmin_(d) {
  const p = PropertiesService.getScriptProperties();
  const id = p.getProperty('ADMIN_ID'), pw = p.getProperty('ADMIN_PASS');
  return !!id && !!pw && d.id === id && d.pass === pw;
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false }); }

  if (d.action === 'submit') {
    if (!d.name || !d.phone) return out_({ ok: false });
    const lock = LockService.getScriptLock(); lock.waitLock(10000);
    sheet_().appendRow([new Date(), clean_(d.name), clean_(d.phone), clean_(d.place), clean_(d.work), clean_(d.msg), 'नई', '']);
    lock.release();
    return out_({ ok: true });
  }

  if (!isAdmin_(d)) { Utilities.sleep(1500); return out_({ ok: false, error: 'auth' }); }
  const sh = sheet_();

  if (d.action === 'list') {
    const rows = sh.getDataRange().getValues().slice(1).map((r, i) => ({
      row: i + 2,
      time: r[0] instanceof Date ? Utilities.formatDate(r[0], 'Asia/Kolkata', 'dd-MM-yyyy HH:mm') : String(r[0]),
      name: r[1], phone: r[2], place: r[3], work: r[4], msg: r[5], status: r[6], note: r[7]
    })).reverse();
    return out_({ ok: true, rows: rows });
  }

  if (d.action === 'update') {
    const n = Number(d.row);
    if (!(n >= 2 && n <= sh.getLastRow())) return out_({ ok: false });
    sh.getRange(n, 7, 1, 2).setValues([[clean_(d.status), clean_(d.note)]]);
    return out_({ ok: true });
  }
  return out_({ ok: false });
}
