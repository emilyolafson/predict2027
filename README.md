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
