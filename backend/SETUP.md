# Registration backend setup (Google Sheet + Apps Script)

Do all of this signed in with your **college Google account**. That account owns the Sheet, stores the receipts in its Drive and sends the emails (1,500 a day).

## 1. Create the Sheet
1. Go to https://sheets.new and name the sheet **Quantum-Learn-A-Thon Registrations**.
2. Open **Extensions → Apps Script**. A new script editor tab opens.

## 2. Paste the code
1. In the editor, open `Code.gs`, delete everything in it and paste the full contents of [`apps-script/Code.gs`](apps-script/Code.gs).
2. Click the **⚙ Project Settings** gear on the left and tick **"Show 'appsscript.json' manifest file in editor"**.
3. Go back to **Editor** (`< >` icon), open `appsscript.json`, replace its contents with [`apps-script/appsscript.json`](apps-script/appsscript.json) and press **Ctrl+S**.

## 3. Run setup once
1. In the function dropdown at the top (next to Debug), choose **`setup`** and click **Run**.
2. Click **Review permissions**, pick your college account and click **Allow**.
   If you see "Google hasn't verified this app", click **Advanced → Go to … (unsafe)**. It's your own script, so this is safe.
3. The log should end with `Setup done. Sheet: … | Receipts folder: … | Emails left today: …`.
   - **Emails left today** should be about **1500**. If it shows **100**, this account is not a Workspace account, so tell Claude.
   - The Sheet now has a **Registrations** tab with headers, and your Drive has a folder called **Quantum-Learn-A-Thon – Payment receipts**.

## 4. Deploy as a web app
1. Click **Deploy → New deployment**, then the gear next to "Select type", and choose **Web app**.
2. Fill in:
   - Description: `v1`
   - Execute as: **Me**
   - Who has access: **Anyone** (not "Anyone with Google account")
3. Click **Deploy** and copy the **Web app URL** (it ends in `/exec`). **Send this URL to Claude.**

> If **"Anyone"** isn't in the list, your college admin blocks public web apps. Redo the steps with a personal Gmail instead. That works, but it can send only 100 emails a day. Extra emails wait in a queue and go out hourly.

## Day-to-day
| Task | How |
|---|---|
| See registrations | The **Registrations** tab: one row per team, receipt images inside the cells, plus a link to each receipt file |
| Check a receipt closely | Click the **Receipt file** link in that member's columns, or open the team's **Receipts folder** |
| Re-send a team's email | Click any cell in the team's row, then in Apps Script choose **`resendSelectedRow`** and click **Run** |
| Emails over the daily limit | Shown as **Queued**. They go out automatically every hour once the limit resets |
| Change the script later | Edit, save, then **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. The URL stays the same |

## Before launch
- Delete the test rows (row 2 and below) and the test team folders inside the receipts folder.
- Keep the Sheet **private**. It contains every team's login password.

## Notes
- Receipts are **not checked automatically**. They're stored for you to verify by hand.
- Login IDs (`QLT-XXXXXX`) and passwords (`XXXX-XXXX-XXXX`) are random and can't be guessed. They're for the future submission portal, not this website.
- A registration is rejected if any member's email or the team name is already registered.
