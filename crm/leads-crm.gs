/**
 * CodeBoomz lead CRM (Google Apps Script).
 * Saves every website enquiry to the "CRM" tab, emails the team and keeps a
 * dashboard in the "CodeBoomz Leads CRM" sheet.
 *
 * Setup steps: crm/SETUP.md. Run setupCrm, run testLead, then deploy as a web app.
 * Later code changes: Manage deployments > edit > New version, so the web address stays the same.
 */
const SHEET_ID = '1We7PGS4IeP1dBtP77DUIiCe_xq5vOkFFm5xeJbk9_wE';
const ALERT_EMAIL = 'admissions@codeboomz.com';
const CRM_TAB = 'CRM';
const DASHBOARD_TAB = 'Dashboard';

const STATUSES = ['New', 'Called, no answer', 'Called, interested', 'Demo booked', 'Demo attended', 'Joined', 'Not interested', 'Wrong number', 'Test'];

// Columns are found by these names, so you may reorder them or add your own,
// but do not rename them.
const HEADERS = [
  'Date', 'Status', 'Counsellor', 'Next follow-up', 'Notes',
  'Name', 'Phone', 'WhatsApp', 'Email', 'Course',
  'Came from', 'Time on site', 'Pages seen', 'Page count', 'Device',
  'Form', 'Enquiry details', 'Marketing consent', 'Past enquiries', 'Fees paid',
  'Ad source', 'Ad medium', 'Ad campaign', 'Ad keyword', 'Google click ID', 'Page address',
];

function openBook_() { return SpreadsheetApp.openById(SHEET_ID); }

// Visitors control this text: limit its length and stop it running as a formula.
function clean_(value, max) {
  const text = String(value == null ? '' : value).trim().slice(0, max || 500);
  return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
}

function columns_(sheet) {
  const names = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getValues()[0];
  const map = {};
  names.forEach(function (n, i) { if (n) map[String(n).trim()] = i + 1; });
  return map;
}

function digits_(v) { return String(v || '').replace(/\D/g, '').slice(-10); }

function saveLead_(p) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sheet = openBook_().getSheetByName(CRM_TAB);
    if (!sheet) throw new Error('The CRM tab is missing. Run setupCrm first.');
    const cols = columns_(sheet);
    const last = sheet.getLastRow();

    let past = 0;
    if (last > 1 && cols.Phone) {
      const mine = digits_(p.phone);
      past = sheet.getRange(2, cols.Phone, last - 1, 1).getValues()
        .filter(function (r) { return mine && digits_(r[0]) === mine; }).length;
    }

    const lead = {
      'Date': new Date(),
      'Status': 'New',
      'Name': clean_(p.name, 100),
      'Phone': clean_(p.phone, 20),
      'WhatsApp': clean_(p.whatsapp, 20),
      'Email': clean_(p.email, 120),
      'Course': clean_(p.course, 120),
      'Came from': clean_(p.came_from, 200),
      'Time on site': clean_(p.time_on_site, 40),
      'Pages seen': clean_(p.pages, 3000),
      'Page count': Number(p.page_count) || '',
      'Device': clean_(p.device, 20),
      'Form': clean_(p.source, 120),
      'Enquiry details': clean_(p.note || p.message, 3000),
      'Marketing consent': clean_(p.consent || 'Not asked', 20),
      'Past enquiries': past,
      'Ad source': clean_(p.utm_source, 200),
      'Ad medium': clean_(p.utm_medium, 200),
      'Ad campaign': clean_(p.utm_campaign, 200),
      'Ad keyword': clean_(p.utm_term, 200),
      'Google click ID': clean_(p.gclid, 200),
      'Page address': clean_(p.page_url, 500),
    };
    const row = last + 1;
    const width = sheet.getLastColumn();
    const values = new Array(width).fill('');
    Object.keys(lead).forEach(function (name) { if (cols[name]) values[cols[name] - 1] = lead[name]; });
    sheet.getRange(row, 1, 1, width).setValues([values]);
    SpreadsheetApp.flush();
    return { row: row, past: past };
  } finally {
    lock.releaseLock();
  }
}

function sendAlert_(p, saved) {
  const one = function (v) { return String(v || '-').replace(/[\r\n]+/g, ' ').slice(0, 200); };
  MailApp.sendEmail({
    to: ALERT_EMAIL,
    subject: 'New enquiry: ' + one(p.name) + ' (' + one(p.course) + ')',
    body: [
      'Name: ' + one(p.name),
      'Phone: ' + one(p.phone),
      'WhatsApp: ' + one(p.whatsapp),
      'Email: ' + one(p.email),
      'Course: ' + one(p.course),
      'Past enquiries from this number: ' + saved.past,
      '',
      'Came from: ' + one(p.came_from),
      'Time on site: ' + one(p.time_on_site) + ' (' + one(p.device) + ')',
      'Pages: ' + String(p.pages || '-').slice(0, 2000),
      '',
      'Form: ' + one(p.source),
      String(p.note || p.message || '').slice(0, 2000),
      '',
      'Open the CRM: https://docs.google.com/spreadsheets/d/' + SHEET_ID + '/edit',
    ].join('\n'),
  });
}

function reply_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

/** Receives the website forms. */
function doPost(e) {
  const p = (e && e.parameter) || {};
  if (digits_(p.phone).length !== 10) return reply_({ result: 'error', error: 'A valid phone number is required' });
  let saved;
  try {
    saved = saveLead_(p);
  } catch (err) {
    console.error('Lead NOT saved: ' + err);
    return reply_({ result: 'error', error: 'Could not save' });
  }
  // A failed email must never lose the lead.
  let email = 'sent';
  try { sendAlert_(p, saved); } catch (err) { email = 'failed'; console.error('Email alert failed: ' + err); }
  return reply_({ result: 'success', email: email });
}

/** Opening the web address shows that the script is live. */
function doGet() { return reply_({ result: 'ok', app: 'CodeBoomz CRM' }); }

/** STEP 1. Run once from the editor. Safe to run again: it never deletes leads. */
function setupCrm() {
  const book = openBook_();
  book.setSpreadsheetTimeZone('Asia/Kolkata');
  const sheet = book.getSheetByName(CRM_TAB) || book.insertSheet(CRM_TAB, 0);
  if (sheet.getLastRow() === 0) sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  const missing = HEADERS.filter(function (h) { return !columns_(sheet)[h]; });
  if (missing.length) sheet.getRange(1, sheet.getLastColumn() + 1, 1, missing.length).setValues([missing]);

  const cols = columns_(sheet);
  const rows = sheet.getMaxRows() - 1;
  const col = function (name) { return sheet.getRange(2, cols[name], rows, 1); };

  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, sheet.getLastColumn()).setFontWeight('bold').setBackground('#0b1736').setFontColor('#ffffff');
  col('Date').setNumberFormat('dd mmm yyyy, hh:mm am/pm');
  col('Next follow-up').setNumberFormat('dd mmm yyyy');
  col('Fees paid').setNumberFormat('#,##0');
  col('Phone').setNumberFormat('@');
  col('WhatsApp').setNumberFormat('@');
  col('Status').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build());
  col('Next follow-up').setDataValidation(SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).build());
  ['Pages seen', 'Enquiry details', 'Notes'].forEach(function (n) { col(n).setWrap(true); sheet.setColumnWidth(cols[n], 320); });
  ['Date', 'Status', 'Name', 'Phone', 'WhatsApp', 'Came from'].forEach(function (n) { sheet.setColumnWidth(cols[n], 150); });
  sheet.setColumnWidth(cols.Course, 230);

  const colour = function (status, bg) {
    return SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(status).setBackground(bg).setRanges([col('Status')]).build();
  };
  const due = col('Next follow-up').getCell(1, 1).getA1Notation();
  sheet.setConditionalFormatRules([
    colour('New', '#fff2cc'), colour('Demo booked', '#d9e7ff'), colour('Demo attended', '#d9e7ff'),
    colour('Joined', '#d5f0dc'), colour('Not interested', '#eeeeee'), colour('Wrong number', '#eeeeee'),
    SpreadsheetApp.newConditionalFormatRule().whenFormulaSatisfied('=AND(ISNUMBER(' + due + '),' + due + '<=TODAY())')
      .setBackground('#f8d0cc').setRanges([col('Next follow-up')]).build(),
  ]);

  buildDashboard_(book, cols);
  console.log('CRM ready. Next: run testLead.');
}

function letter_(n) {
  let s = '';
  while (n > 0) { s = String.fromCharCode(65 + ((n - 1) % 26)) + s; n = Math.floor((n - 1) / 26); }
  return s;
}

function buildDashboard_(book, cols) {
  const d = book.getSheetByName(DASHBOARD_TAB) || book.insertSheet(DASHBOARD_TAB, 1);
  d.clear();
  const c = function (name) { const l = letter_(cols[name]); return CRM_TAB + '!$' + l + '$2:$' + l; };
  const real = c('Status') + ',"<>Test",' + c('Date') + ',">0"';
  const table = function (name) {
    // Leads and joined students for each value of a column, biggest first.
    const v = c(name), s = c('Status');
    return '=IFERROR(LET(v,FILTER(' + v + ',' + v + '<>"",' + s + '<>"Test"),u,UNIQUE(v),' +
      'SORT(HSTACK(u,MAP(u,LAMBDA(x,SUMPRODUCT(--(v=x)))),' +
      'MAP(u,LAMBDA(x,SUMPRODUCT((' + v + '=x)*(' + s + '="Joined"))))),2,FALSE)),"No leads yet")';
  };

  d.getRange('A1').setValue('CodeBoomz leads').setFontSize(16).setFontWeight('bold');
  d.getRange('A3:B10').setValues([
    ['Total leads', '=COUNTIFS(' + real + ')'],
    ['Last 7 days', '=COUNTIFS(' + real + ',' + c('Date') + ',">="&(TODAY()-6))'],
    ['This month', '=COUNTIFS(' + real + ',' + c('Date') + ',">="&(EOMONTH(TODAY(),-1)+1))'],
    ['Not called yet', '=COUNTIFS(' + c('Status') + ',"New")'],
    ['Follow-ups due', '=COUNTIFS(' + c('Next follow-up') + ',"<="&TODAY(),' + c('Next follow-up') + ',">0",' + c('Status') + ',"<>Joined",' + c('Status') + ',"<>Not interested",' + c('Status') + ',"<>Test")'],
    ['Joined', '=COUNTIFS(' + c('Status') + ',"Joined")'],
    ['Leads that joined', '=IFERROR(B8/B3,0)'],
    ['Fees collected', '=SUMIFS(' + c('Fees paid') + ',' + c('Status') + ',"<>Test")'],
  ]);
  d.getRange('B9').setNumberFormat('0.0%');
  d.getRange('B10').setNumberFormat('"₹"#,##0');
  d.getRange('A3:A10').setFontWeight('bold');
  [['D', 'Course'], ['H', 'Came from'], ['L', 'Status']].forEach(function (t) {
    const start = d.getRange(t[0] + '3');
    start.offset(0, 0, 1, 3).setValues([[t[1], 'Leads', 'Joined']]).setFontWeight('bold').setBackground('#eef3ff');
    start.offset(1, 0).setFormula(table(t[1]));
    d.setColumnWidth(start.getColumn(), 240);
  });
  d.setColumnWidth(1, 160);
}

/**
 * STEP 2. Run from the editor. Google asks for permission the first time: allow
 * it. Adds one row marked "Test" and emails ALERT_EMAIL. If the email
 * is not allowed, this stops with the reason in the log.
 */
function testLead() {
  const p = {
    name: 'TEST lead', phone: '+91 9876543210', whatsapp: '+91 9876543210', course: 'Test course',
    source: 'Apps Script test', note: 'Test row, safe to delete', consent: 'No',
    came_from: 'Test', pages: 'Home (40 sec) > Pricing (2 min)', page_count: '2',
    time_on_site: '2 min 40 sec', device: 'Computer',
  };
  const saved = saveLead_(p);
  const sheet = openBook_().getSheetByName(CRM_TAB);
  sheet.getRange(saved.row, columns_(sheet).Status).setValue('Test');
  console.log('Row saved in the CRM tab, row ' + saved.row);
  sendAlert_(p, saved);
  console.log('Email sent to ' + ALERT_EMAIL);
}

/** Removes every row marked "Test" or named "TEST ...". Run from the editor whenever you like. */
function deleteTestRows() {
  const sheet = openBook_().getSheetByName(CRM_TAB);
  const cols = columns_(sheet);
  const rows = sheet.getRange(2, 1, Math.max(sheet.getLastRow() - 1, 1), sheet.getLastColumn()).getValues();
  let removed = 0;
  for (let i = rows.length - 1; i >= 0; i--) {
    const status = String(rows[i][cols.Status - 1]);
    const name = String(rows[i][cols.Name - 1]);
    if (status === 'Test' || /^TEST\b/.test(name)) { sheet.deleteRow(i + 2); removed++; }
  }
  console.log('Removed ' + removed + ' test row(s).');
}
