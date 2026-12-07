# AI 2027 Forecasting Tournament

Static site at https://emilyolafson.github.io/predict2027/

## Running the tournament
Players pick their display name from a dropdown (names from the interest form, plus "I'm not on the list"). No emails are collected. "Submit my picks" sends username and picks to a Google Form, and responses land in the private Google Sheet "AI 2027 Tournament entries". Its "Picks by question" tab shows one column per question. Question IDs never change once people have answered; new questions get new numbers (23+) so old entries still line up.

Art: Microsoft Fluent 3D emoji (MIT license), loaded from jsDelivr.

1. Visit `https://emilyolafson.github.io/predict2027/#organizer` once in your own browser; the Organizer tab then stays visible there.
2. Copy the whole **Picks** column from the responses Sheet and paste it into the Organizer tab. The latest submission under each name replaces earlier ones.
3. After entries close, click **Download results.json**, replace `results.json` here, commit and push.
4. During 2027, record results in the Organizer tab and re-publish the same way.

Organizer data lives only in that browser's localStorage. Use **Load the live results.json** to restore it on another device.

When you mark a question as happened or not in the Organizer tab, a "resolved on" date is filled in with today (edit it if needed). Standings use those dates to draw the penalty-over-time race chart. Until the first question resolves, Standings shows an example chart with sample players.

## Confirmations
- After submitting, players see a receipt of their picks on the page, with a Copy button. A second submission says "Picks updated".
- The Sheet's **Submitted** tab lists only names and last-submitted times (no picks, no emails). Published to the web as CSV and set as `SUBMITTED_CSV` in `index.html`, it lets the site tell a player on a new browser that they've already submitted. The two old test usernames are filtered out of it.
- `sheet-email-script.gs` emails each player a copy of their picks the moment they submit. It runs in the organizer's Google account as an Apps Script attached to the Sheet and reads emails from a private **Emails** tab (name, email). Setup steps are at the top of the file.
- Players who choose "I'm not on the list" (or a name added from the Submitted tab) see an optional email box. The site sends it as the form's built-in `emailAddress` field, so it lands in the private Email column of Form Responses; the email script copies it into the Emails tab.
- Names that appear in the published Submitted tab but aren't in `NAMES` are added to the dropdown automatically (except 🤖 chatbots), so typed-in players can come back and resubmit. They also count toward the pot.
- Pot: list paying players (one per row, name as on the site) in the Sheet's private **Paid** tab. The Submitted tab's "Paid count" column publishes only the number, and the site shows $5 × that count.
