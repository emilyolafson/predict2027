# AI 2027 Forecasting Tournament

Static site at https://emilyolafson.github.io/predict2027/

## Running the tournament
Entries are saved automatically: "Submit my picks" sends email, username and picks to a Google Form, and responses land in the private Google Sheet "AI 2027 Tournament entries" in Em's Drive.

1. Visit `https://emilyolafson.github.io/predict2027/#organizer` once in your own browser; the Organizer tab then stays visible there.
2. Copy the whole **Picks** column from the responses Sheet and paste it into the Organizer tab. Each person's latest submission replaces earlier ones.
3. After entries close, click **Download results.json**, replace `results.json` here, commit and push. It has usernames and picks only, never emails.
4. During 2027, record results in the Organizer tab and re-publish the same way.

Organizer data lives only in that browser's localStorage. Use **Load the live results.json** to restore it on another device.
