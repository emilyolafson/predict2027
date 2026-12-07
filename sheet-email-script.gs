/**
 * AI 2027 tournament: email each player a copy of their picks when they submit.
 *
 * Lives in the responses Google Sheet (Extensions > Apps Script), runs in the
 * organizer's own Google account, and sends from the organizer's Gmail.
 * Player emails stay in a private "Emails" tab of the Sheet:
 *   column A = name exactly as picked on the site, column B = email.
 * Players who aren't on the list can type an email on the site; it arrives
 * in the form's Email question. It's used for that submission and added to
 * the Emails tab, so their later resubmissions get a copy too.
 * Nothing here goes to the website or GitHub.
 *
 * Setup: add a trigger for sendPicksEmail, event source "From spreadsheet",
 * event type "On form submit".
 */

const EMAILS_TAB = "Emails";
const PICKS_TAB = "Picks by question";
const SITE = "https://emilyolafson.github.io/predict2027/";

function sendPicksEmail(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const v = e.namedValues;
  const name = String((v["Username"] || [""])[0]).trim();
  const readable = String((v["Readable picks"] || [""])[0]);
  if (!name) return;

  // An email typed on the site wins; otherwise use the Emails tab.
  let typed = "";
  Object.keys(v).forEach(function (k) {
    if (/email/i.test(k) && !typed) typed = String((v[k] || [""])[0]).trim();
  });
  if (typed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(typed)) typed = "";
  if (typed) rememberEmail(ss, name, typed);
  const email = typed || lookupEmail(ss, name);
  if (!email) {
    // Tell the organizer so they can add the person to the Emails tab.
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(),
      "AI 2027: no email for " + name,
      name + " just submitted picks, but there's no row for them in the " + EMAILS_TAB + " tab, so no copy was sent.");
    return;
  }

  // "Q19B=35; Q4=89" -> {Q19B: 35, Q4: 89}
  const picks = {};
  readable.split(";").forEach(function (p) {
    const m = p.trim().match(/^(Q[0-9A-Z]+)=(\d+)$/);
    if (m) picks[m[1]] = m[2];
  });

  // Question titles in site order, from the Picks by question tab:
  // row 1 has "#4b …and it hits #1", row 2's formula names the ID (Q19B).
  const sh = ss.getSheetByName(PICKS_TAB);
  const last = sh.getLastColumn();
  const heads = sh.getRange(1, 3, 1, last - 2).getValues()[0];
  const forms = sh.getRange(2, 3, 1, last - 2).getFormulas()[0];
  const lines = [];
  heads.forEach(function (h, i) {
    const m = String(forms[i]).match(/\|; \)(Q[0-9A-Z]+)=/);
    if (!h || !m) return;
    const val = picks[m[1]];
    lines.push(h + ": " + (val !== undefined ? val + "%" : "blank (counts as 50%)"));
  });

  const when = Utilities.formatDate(new Date(), ss.getSpreadsheetTimeZone(), "MMM d 'at' h:mm a");
  const body =
    "Hi " + name + ",\n\n" +
    "Here are the AI 2027 picks you submitted on " + when + ". " +
    "If you submit again before entries close on Dec 31, your newest picks replace these.\n\n" +
    lines.join("\n") +
    "\n\nStandings: " + SITE + "#standings\n";

  MailApp.sendEmail(email, "Your AI 2027 picks", body);
}

function lookupEmail(ss, name) {
  const sh = ss.getSheetByName(EMAILS_TAB);
  if (!sh) return "";
  const rows = sh.getDataRange().getValues();
  const want = name.toLowerCase();
  for (let i = 0; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toLowerCase() === want) return String(rows[i][1]).trim();
  }
  return "";
}

// Add or update the player's row in the Emails tab.
function rememberEmail(ss, name, email) {
  const sh = ss.getSheetByName(EMAILS_TAB) || ss.insertSheet(EMAILS_TAB);
  const rows = sh.getDataRange().getValues();
  const want = name.toLowerCase();
  for (let i = 0; i < rows.length; i++) {
    if (String(rows[i][0]).trim().toLowerCase() === want) {
      sh.getRange(i + 1, 2).setValue(email);
      return;
    }
  }
  sh.appendRow([name, email]);
}
