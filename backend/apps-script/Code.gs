/**
 * Quantum-Learn-A-Thon: registration backend (Google Apps Script web app).
 *
 * What it does for each team registration posted by the website:
 *   1. Validates the payload (same rules as the website form).
 *   2. Rejects a team if any member's email is already registered.
 *   3. Saves every payment receipt to a Drive folder (one sub-folder per team).
 *   4. Generates a random, non-guessable Login ID + password for the team
 *      (for the separate submission portal; NOT used by this website).
 *   5. Appends one row per team to the "Registrations" sheet, with receipt
 *      images shown inside the cells (PDF receipts get a Drive link).
 *   6. Emails every team member their team details + login + WhatsApp link.
 *      If the daily email quota runs out, the row is marked "Queued" and an
 *      hourly trigger sends it later.
 *
 * Setup: see backend/SETUP.md. Run `setup` once from the editor, then deploy
 * as a web app (Execute as: Me, Who has access: Anyone).
 */

// ─────────────────────────── Event details (used in the email) ───────────────────────────
const EVENT = {
  name: 'Quantum-Learn-A-Thon',
  website: 'https://quantum-learn-a-thon.github.io/',
  whatsapp: 'https://chat.whatsapp.com/JA2V1ka7ZCVGAZD2h4Z8wT',
  organizer: 'School of Computer Science and Engineering (SCOPE), VIT Chennai',
  collaborator: 'Tech Researchers Club (TRC), VIT Chennai',
  sponsor: 'Intrino',
  coordinators: [
    { name: 'Hemeshwar', phone: '7200059116' },
    { name: 'Dhinesh', phone: '8608928695' },
  ],
};

// ─────────────────────────── Sheet layout ───────────────────────────
const SHEET_NAME = 'Registrations';
const MAX_MEMBERS = 4;
const BASE_HEADERS = [
  'Reg #', 'Registered at (IST)', 'Login ID', 'Password', 'Team name', 'College',
  'Team size', 'GitHub repo', 'Email status', 'Receipts folder',
];
const MEMBER_FIELDS = ['Name', 'Phone', 'Email', 'Receipt', 'Receipt file'];
const COL = {
  regNo: 1, registeredAt: 2, loginId: 3, password: 4, teamName: 5, college: 6,
  teamSize: 7, github: 8, emailStatus: 9, folder: 10,
};
const memberCol = (i, field) => BASE_HEADERS.length + 1 + i * MEMBER_FIELDS.length + MEMBER_FIELDS.indexOf(field);
const TOTAL_COLS = BASE_HEADERS.length + MAX_MEMBERS * MEMBER_FIELDS.length;

const ALLOWED_MIME = ['image/jpeg', 'image/png', 'application/pdf'];
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Unambiguous characters (no 0/O, 1/I). 32 symbols, so byte % 32 is unbiased.
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

// ─────────────────────────── One-time setup (run from the editor) ───────────────────────────
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Open this script from the Google Sheet (Extensions → Apps Script) and run setup again.');
  const props = PropertiesService.getScriptProperties();
  props.setProperty('SHEET_ID', ss.getId());

  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  const headers = BASE_HEADERS.slice();
  for (let i = 0; i < MAX_MEMBERS; i++) MEMBER_FIELDS.forEach((f) => headers.push(`M${i + 1} ${f}`));
  sheet.getRange(1, 1, 1, headers.length).setValues([headers])
    .setFontWeight('bold').setBackground('#0b1020').setFontColor('#ffffff').setWrap(true);
  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(COL.teamName);
  // Phones and IDs as plain text so leading zeros / formats are kept.
  sheet.getRange(1, 1, sheet.getMaxRows(), TOTAL_COLS).setNumberFormat('@');
  for (let i = 0; i < MAX_MEMBERS; i++) sheet.setColumnWidth(memberCol(i, 'Receipt'), 170);

  // Drive folder for receipts.
  if (!props.getProperty('FOLDER_ID')) {
    const folder = DriveApp.createFolder(`${EVENT.name} – Payment receipts`);
    props.setProperty('FOLDER_ID', folder.getId());
  }

  // Hourly trigger that sends any emails held back by the daily quota.
  // Optional: if Google refuses (some college accounts limit triggers), setup still completes
  // and queued emails can be sent by running processEmailQueue by hand.
  let trigger = 'hourly email retry ON';
  try {
    ScriptApp.getProjectTriggers()
      .filter((t) => t.getHandlerFunction() === 'processEmailQueue')
      .forEach((t) => ScriptApp.deleteTrigger(t));
    ScriptApp.newTrigger('processEmailQueue').timeBased().everyHours(1).create();
  } catch (err) {
    trigger = 'hourly email retry OFF (' + err.message + ')';
  }

  Logger.log('Setup done. Sheet: %s | Receipts folder: %s | Emails left today: %s | %s',
    ss.getUrl(), DriveApp.getFolderById(props.getProperty('FOLDER_ID')).getUrl(), MailApp.getRemainingDailyQuota(), trigger);
}

// ─────────────────────────── Web app entry points ───────────────────────────
function doGet() {
  return json({ ok: true, service: `${EVENT.name} registration` });
}

function doPost(e) {
  try {
    return handleRegistration(e);
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: 'Something went wrong on our side. Please try again, or contact a coordinator.' });
  }
}

function handleRegistration(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return json({ ok: false, error: 'Invalid request.' });
  }

  // Honeypot: real users never fill this hidden field.
  if (data.website) return json({ ok: true, loginId: '' });

  const problem = validate(data);
  if (problem) return json({ ok: false, error: problem });

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(120000);
  } catch (err) {
    return json({ ok: false, error: 'The server is busy. Please try again in a minute.' });
  }

  let rowIndex;
  let creds;
  try {
    const sheet = getSheet();
    const existing = sheet.getLastRow() > 1
      ? sheet.getRange(2, 1, sheet.getLastRow() - 1, TOTAL_COLS).getValues()
      : [];

    // Duplicate checks: member email or team name already registered.
    const usedEmails = new Set();
    const usedTeams = new Set();
    const usedIds = new Set();
    existing.forEach((r) => {
      usedTeams.add(String(r[COL.teamName - 1]).trim().toLowerCase());
      usedIds.add(String(r[COL.loginId - 1]));
      for (let i = 0; i < MAX_MEMBERS; i++) {
        const m = String(r[memberCol(i, 'Email') - 1]).trim().toLowerCase();
        if (m) usedEmails.add(m);
      }
    });
    const dupEmail = data.members.map((m) => m.email.trim().toLowerCase()).find((m) => usedEmails.has(m));
    if (dupEmail) return json({ ok: false, error: `${dupEmail} is already registered in another team.` });
    if (usedTeams.has(data.teamName.trim().toLowerCase())) {
      return json({ ok: false, error: 'This team name is already taken. Please choose another.' });
    }

    let loginId;
    do { loginId = 'QLT-' + randomCode(6); } while (usedIds.has(loginId));
    creds = { loginId, password: [randomCode(4), randomCode(4), randomCode(4)].join('-') };

    // Save receipts to Drive.
    const root = DriveApp.getFolderById(prop('FOLDER_ID'));
    const teamFolder = root.createFolder(`${loginId} – ${data.teamName.trim()}`);
    const files = data.members.map((m, i) => {
      const r = m.receipt;
      const ext = r.mimeType === 'application/pdf' ? 'pdf' : r.mimeType === 'image/png' ? 'png' : 'jpg';
      const blob = Utilities.newBlob(Utilities.base64Decode(r.data), r.mimeType, `M${i + 1}_${safe(m.name)}.${ext}`);
      return teamFolder.createFile(blob);
    });

    const regNo = existing.length + 1;
    const row = new Array(TOTAL_COLS).fill('');
    row[COL.regNo - 1] = String(regNo);
    row[COL.registeredAt - 1] = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd MMM yyyy, hh:mm:ss a');
    row[COL.loginId - 1] = creds.loginId;
    row[COL.password - 1] = creds.password;
    row[COL.teamName - 1] = data.teamName.trim();
    row[COL.college - 1] = data.college.trim();
    row[COL.teamSize - 1] = String(data.members.length);
    row[COL.github - 1] = data.github.trim();
    row[COL.emailStatus - 1] = 'Sending…';
    row[COL.folder - 1] = teamFolder.getUrl();
    data.members.forEach((m, i) => {
      row[memberCol(i, 'Name') - 1] = m.name.trim();
      row[memberCol(i, 'Phone') - 1] = m.phone.trim();
      row[memberCol(i, 'Email') - 1] = m.email.trim().toLowerCase();
      row[memberCol(i, 'Receipt file') - 1] = files[i].getUrl();
    });

    sheet.appendRow(row);
    rowIndex = sheet.getLastRow();
    sheet.setRowHeight(rowIndex, 140);

    // Receipt images inside cells (PDFs can't be cell images: they keep the Drive link only).
    data.members.forEach((m, i) => {
      const cell = sheet.getRange(rowIndex, memberCol(i, 'Receipt'));
      if (m.receipt.mimeType === 'application/pdf') {
        cell.setValue('PDF – see Receipt file');
        return;
      }
      try {
        const img = SpreadsheetApp.newCellImage()
          .setSourceUrl(`data:${m.receipt.mimeType};base64,${m.receipt.data}`)
          .setAltTextTitle(`${m.name.trim()} – payment receipt`)
          .build();
        cell.setValue(img);
      } catch (err) {
        cell.setValue('Image failed – see Receipt file');
      }
    });
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }

  // Emails are sent outside the lock so other registrations aren't blocked.
  const status = sendTeamEmails(rowIndex);
  getSheet().getRange(rowIndex, COL.emailStatus).setValue(status);

  return json({ ok: true, loginId: creds.loginId, emailStatus: status });
}

// ─────────────────────────── Validation ───────────────────────────
function validate(d) {
  if (!d || typeof d !== 'object') return 'Invalid request.';
  if (!str(d.teamName) || d.teamName.trim().length > 80) return 'Team name is required (max 80 characters).';
  if (!str(d.college) || d.college.trim().length > 150) return 'College name is required.';
  if (!str(d.github) || !/^https:\/\/github\.com\/[^/\s]+\/[^/\s]+/.test(d.github.trim())) return 'Enter a valid GitHub project link.';
  if (!Array.isArray(d.members) || d.members.length < 3 || d.members.length > MAX_MEMBERS) return 'A team must have 3 or 4 members.';
  const seen = new Set();
  for (let i = 0; i < d.members.length; i++) {
    const m = d.members[i] || {};
    const n = `Member ${i + 1}`;
    if (!str(m.name) || m.name.trim().length > 100) return `${n}: name is required.`;
    if (!str(m.phone) || !/^[0-9]{10}$/.test(m.phone.trim())) return `${n}: enter a valid 10-digit phone number.`;
    if (!str(m.email) || !EMAIL_RE.test(m.email.trim()) || m.email.trim().length > 254) return `${n}: enter a valid email address.`;
    const e = m.email.trim().toLowerCase();
    if (seen.has(e)) return `${n}: each member needs a different email address.`;
    seen.add(e);
    const r = m.receipt || {};
    if (!ALLOWED_MIME.includes(r.mimeType) || !str(r.data)) return `${n}: payment receipt (PNG, JPG or PDF) is required.`;
    if (r.data.length * 0.75 > MAX_FILE_BYTES) return `${n}: receipt file is too large (max 5 MB).`;
  }
  return '';
}

// ─────────────────────────── Emails ───────────────────────────
/** Sends the welcome email to every member of the team in `rowIndex`. Returns a status string. */
function sendTeamEmails(rowIndex) {
  const sheet = getSheet();
  const r = sheet.getRange(rowIndex, 1, 1, TOTAL_COLS).getValues()[0];
  const team = {
    teamName: r[COL.teamName - 1],
    college: r[COL.college - 1],
    loginId: r[COL.loginId - 1],
    password: r[COL.password - 1],
    members: [],
  };
  for (let i = 0; i < MAX_MEMBERS; i++) {
    const email = r[memberCol(i, 'Email') - 1];
    if (email) team.members.push({ name: r[memberCol(i, 'Name') - 1], email, phone: r[memberCol(i, 'Phone') - 1] });
  }

  if (MailApp.getRemainingDailyQuota() < team.members.length) return 'Queued (daily email limit reached)';

  const failed = [];
  team.members.forEach((m) => {
    try {
      MailApp.sendEmail({
        to: m.email,
        subject: `You're registered: ${team.teamName} | ${EVENT.name}`,
        name: EVENT.name,
        htmlBody: emailHtml(team, m),
        body: emailText(team, m),
      });
    } catch (err) {
      failed.push(m.email);
    }
  });
  const sentAt = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd MMM, hh:mm a');
  return failed.length
    ? `Failed for: ${failed.join(', ')} (${sentAt})`
    : `Sent to ${team.members.length}/${team.members.length} (${sentAt})`;
}

/** Hourly trigger: sends emails for rows that were queued because of the daily quota. */
function processEmailQueue() {
  const sheet = getSheet();
  const last = sheet.getLastRow();
  if (last < 2) return;
  const statuses = sheet.getRange(2, COL.emailStatus, last - 1, 1).getValues();
  for (let i = 0; i < statuses.length; i++) {
    const s = String(statuses[i][0]);
    if (!s.startsWith('Queued') && !s.startsWith('Sending')) continue;
    const status = sendTeamEmails(i + 2);
    sheet.getRange(i + 2, COL.emailStatus).setValue(status);
    if (status.startsWith('Queued')) return; // quota exhausted; try again next hour
  }
}

/** Re-send the email for one team: select any cell in its row, then run this from the editor. */
function resendSelectedRow() {
  const row = SpreadsheetApp.getActiveSheet().getActiveRange().getRow();
  if (row < 2) throw new Error('Select a cell in a team row first.');
  getSheet().getRange(row, COL.emailStatus).setValue(sendTeamEmails(row));
}

function emailHtml(team, me) {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const members = team.members.map((m) => `<li style="margin:2px 0">${esc(m.name)}</li>`).join('');
  const coords = EVENT.coordinators.map((c) => `${esc(c.name)}: <a href="tel:${c.phone}" style="color:#0e7490">${c.phone}</a>`).join('<br>');
  const td = 'padding:6px 12px 6px 0;color:#475569;font-size:14px;vertical-align:top';
  const tv = 'padding:6px 0;color:#0f172a;font-size:14px;font-weight:600';
  return `<!doctype html><html><body style="margin:0;background:#f1f5f9;font-family:Segoe UI,Roboto,Helvetica,Arial,sans-serif">
<div style="max-width:600px;margin:0 auto;padding:24px 12px">
 <div style="background:#05060f;border-radius:16px 16px 0 0;padding:28px 28px 22px">
  <div style="font-size:11px;letter-spacing:2px;color:#67e8f9;text-transform:uppercase">Intrino × SCOPE × TRC × VIT Chennai</div>
  <div style="font-size:26px;font-weight:700;color:#ffffff;margin-top:8px">${EVENT.name}</div>
  <div style="font-size:15px;color:#cbd5e1;margin-top:6px">Registration confirmed ✅</div>
 </div>
 <div style="background:#ffffff;border-radius:0 0 16px 16px;padding:28px">
  <p style="font-size:15px;color:#0f172a;margin:0 0 14px">Hi ${esc(me.name)},</p>
  <p style="font-size:15px;color:#334155;line-height:1.6;margin:0 0 18px">Your team is registered for <b>${EVENT.name}</b>. Here are your team details. Please keep this email safe.</p>

  <h3 style="font-size:15px;color:#0f172a;margin:22px 0 6px">Team details</h3>
  <table style="border-collapse:collapse">
   <tr><td style="${td}">Team name</td><td style="${tv}">${esc(team.teamName)}</td></tr>
   <tr><td style="${td}">College</td><td style="${tv}">${esc(team.college)}</td></tr>
   <tr><td style="${td}">Members</td><td style="${tv}"><ol style="margin:0;padding-left:18px;font-weight:600">${members}</ol></td></tr>
  </table>

  <div style="margin:22px 0;padding:18px;border:1px solid #a5f3fc;background:#ecfeff;border-radius:12px">
   <div style="font-size:15px;font-weight:700;color:#0f172a">🔑 Your team login</div>
   <table style="border-collapse:collapse;margin-top:8px">
    <tr><td style="${td}">Login ID</td><td style="${tv};font-family:Consolas,monospace;font-size:16px">${esc(team.loginId)}</td></tr>
    <tr><td style="${td}">Password</td><td style="${tv};font-family:Consolas,monospace;font-size:16px">${esc(team.password)}</td></tr>
   </table>
   <p style="font-size:13px;color:#475569;line-height:1.6;margin:10px 0 0">One login per team, shared by all members. You'll use it on the <b>${EVENT.name} submission portal</b>, where you'll pick your track and submit your work. We'll share the portal link before Round 1. Don't share these details with anyone outside your team.</p>
  </div>

  <div style="margin:22px 0;padding:18px;border:1px solid #bbf7d0;background:#f0fdf4;border-radius:12px">
   <div style="font-size:15px;font-weight:700;color:#0f172a">💬 Join the WhatsApp group (every member)</div>
   <p style="font-size:13px;color:#475569;line-height:1.6;margin:6px 0 12px">All announcements, the portal link and the Round 1 instructions will be shared here.</p>
   <a href="${EVENT.whatsapp}" style="display:inline-block;background:#16a34a;color:#ffffff;text-decoration:none;font-weight:600;font-size:14px;padding:10px 18px;border-radius:8px">Join WhatsApp group</a>
  </div>

  <h3 style="font-size:15px;color:#0f172a;margin:22px 0 6px">Key dates</h3>
  <table style="border-collapse:collapse">
   <tr><td style="${td}">14 Dec, 8:00 AM – 4:00 PM</td><td style="${tv}">Round 1 (online)</td></tr>
   <tr><td style="${td}">14 Dec, midnight</td><td style="${tv}">Top 10 teams announced</td></tr>
   <tr><td style="${td}">15 Dec, 10:00 AM</td><td style="${tv}">Finals at VIT Chennai</td></tr>
   <tr><td style="${td}">15 Dec, 2:00 PM</td><td style="${tv}">Results</td></tr>
  </table>

  <h3 style="font-size:15px;color:#0f172a;margin:22px 0 6px">Good to know</h3>
  <ul style="font-size:14px;color:#334155;line-height:1.7;margin:0;padding-left:18px">
   <li>Team members can't be changed after registration.</li>
   <li>One track per team, and it can't be switched later.</li>
   <li>Build during the event only. Pre-built or reused code isn't allowed (commit history is checked).</li>
   <li>Shortlisted teams: every member must attend the finals with a laptop, charger and college ID. Food, stay and travel are not provided.</li>
  </ul>

  <h3 style="font-size:15px;color:#0f172a;margin:22px 0 6px">Need help?</h3>
  <p style="font-size:14px;color:#334155;line-height:1.7;margin:0">${coords}</p>

  <p style="font-size:14px;color:#334155;margin:22px 0 0">All the best,<br><b>Team ${EVENT.name}</b></p>
  <p style="font-size:12px;color:#94a3b8;line-height:1.6;margin:22px 0 0;border-top:1px solid #e2e8f0;padding-top:14px">${EVENT.organizer}, in collaboration with ${EVENT.collaborator}. Sponsored by ${EVENT.sponsor}.<br><a href="${EVENT.website}" style="color:#0e7490">${EVENT.website}</a></p>
 </div>
</div></body></html>`;
}

function emailText(team, me) {
  return [
    `Hi ${me.name},`,
    '',
    `Your team is registered for ${EVENT.name}.`,
    '',
    `Team name: ${team.teamName}`,
    `College: ${team.college}`,
    `Members: ${team.members.map((m) => m.name).join(', ')}`,
    '',
    'YOUR TEAM LOGIN (for the submission portal, link shared before Round 1)',
    `Login ID: ${team.loginId}`,
    `Password: ${team.password}`,
    'One login per team. Don\'t share it outside your team.',
    '',
    `Join the WhatsApp group (every member): ${EVENT.whatsapp}`,
    '',
    'Key dates: Round 1 online 14 Dec 8 AM–4 PM · Top 10 announced 14 Dec midnight · Finals at VIT Chennai 15 Dec 10 AM · Results 2 PM',
    '',
    `Need help? ${EVENT.coordinators.map((c) => `${c.name}: ${c.phone}`).join(' · ')}`,
    '',
    `Team ${EVENT.name}`,
    EVENT.website,
  ].join('\n');
}

// ─────────────────────────── Helpers ───────────────────────────
/** Cryptographically random code from ALPHABET (SHA-256 of two random UUIDs). */
function randomCode(len) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Utilities.getUuid());
  let out = '';
  for (let i = 0; i < len; i++) out += ALPHABET[(bytes[i] & 0xff) % ALPHABET.length];
  return out;
}

function getSheet() {
  return SpreadsheetApp.openById(prop('SHEET_ID')).getSheetByName(SHEET_NAME);
}

function prop(key) {
  const v = PropertiesService.getScriptProperties().getProperty(key);
  if (!v) throw new Error(`Missing script property ${key}. Run setup() first.`);
  return v;
}

function str(v) {
  return typeof v === 'string' && v.trim().length > 0;
}

function safe(s) {
  return String(s).replace(/[^a-zA-Z0-9 _-]/g, '').trim().slice(0, 40) || 'member';
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
