# Kairi Buen’s automation portfolio

A buildless portfolio written in HTML, CSS, and a small amount of JavaScript. The site uses system fonts, an original CSS workstation illustration, and no third-party requests.

## Files

| Path | Purpose |
| --- | --- |
| `public/index.html` | Homepage with selected work, capabilities, about, planned builds, and contact |
| `public/projects/lead-entry.html` | Lead-entry case study and interactive fictional-data demo |
| `public/projects/orkestra.html` | Internship case study with individual contributions |
| `public/resume.html` | Web résumé with an approved PDF placeholder |
| `public/assets/site.css` | Shared styles and illustration |
| `public/assets/lead-demo.js` | Browser-only demo behavior |
| `public/assets/terminal.svg` | Favicon and site mark |

## Open locally in VS Code

Open the extracted project folder in VS Code. Double-click `public/index.html` in File Explorer for a quick preview. The site uses relative resource paths and also works from a local server.

From the project folder, run this in the VS Code terminal if Python is installed.

```powershell
python -m http.server 8000 --bind 127.0.0.1 --directory public
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/). If Windows uses the Python launcher, replace `python` with `py`. Stop the server with Ctrl+C. No npm install or extension is required.

## Before sharing with employers

- In `public/index.html`, replace the pending contact items with your public email, GitHub, and LinkedIn links. For example, change the email row to `<li><a href="mailto:YOUR_EMAIL">Email me</a></li>`.
- Put the approved PDF in `public/assets/` and replace the PDF note in `public/resume.html` with a link such as `<a class="text-link" href="assets/kairi-buen-resume.pdf">Download résumé PDF</a>`. Review the web résumé against the final PDF.
- Fill the image slots below. The interactive lead-entry demo is a standalone recreation with fictional data.
- For lead-entry time savings, time the same fictional sample batch both ways and report the batch size, timings, and conditions.
- For Orkestra, confirm which workflow, fix, test, or runbook section you personally worked on. A short description with a PR, ticket, or sanitized run record is enough to make the caption specific.
- Try the site on your phone and check the final links from the deployed URL before adding it to your OnlineJobs.ph profile.

## Portrait and screenshots

| Suggested filename | What to send | Where it goes |
| --- | --- | --- |
| `kairi-portrait.jpg` | A clear head-and-shoulders photo. A vertical crop works well. | Homepage, About |
| `lead-extension.png` | The extension popup with a fictional record pasted in and both role buttons visible. | Lead entry, Paste and select a role |
| `lead-filled-form.png` | The same record in the recreated form after filling. Show the role, contact, and facility fields and keep Submit visible if the recreated form has it. | Lead entry, Review the completed form |
| `lead-validation.png` | The popup warning after you omit the selected contact name or facility from a fictional record. | Lead entry, Handle incomplete input |
| `orkestra-draft.png` | A sample caption and image in the dashboard with its review state visible. | Orkestra, Generated draft in review |
| `orkestra-scheduled.png` | The same sample post after approval, with scheduled time and selected platforms visible. | Orkestra, Approval and scheduling |
| `orkestra-workflow.png` | A readable crop of one n8n workflow stage. Include which part you worked on in a short note, if known. | Orkestra, n8n workflow |

Use fictional data and a recreated form for lead entry. For Orkestra, share only images approved for public use. Crop or redact customer content, account details, credentials, and internal URLs. If available, a sanitized execution result or approved test post can support a fourth image. Label simulations as such.

To add the files yourself, save them to `public/assets/media/`. Replace the matching `<div class="media-placeholder">` with an `<img>` in its figure and keep the caption. Use `assets/media/` from the homepage and `../assets/media/` from either project page. Describe the visible result in the image’s `alt` text.

## Deploy to Cloudflare Pages for ₱0

1. Create a GitHub repository and upload this project’s contents. The repository root should include `README.md` and the `public/` folder. You can use GitHub’s upload interface or push from VS Code Source Control.
2. In the [Cloudflare dashboard](https://dash.cloudflare.com/), open **Workers & Pages**, create an application, and continue to **Pages**. Select **Import an existing Git repository**, connect GitHub, and select the portfolio repository.
3. Use the settings below and select **Save and Deploy**.

| Setting | Value |
| --- | --- |
| Production branch | `main` (or the actual default branch in GitHub) |
| Framework preset | None |
| Build command | Leave blank |
| Build output directory | `public` |
| Root directory | Leave blank |

4. Open the assigned `*.pages.dev` link. Test the homepage, both project pages, the lead-entry demo, and your contact links. Changes pushed to the production branch trigger another deployment.

The Cloudflare Pages Free plan and included `pages.dev` address are sufficient. [Cloudflare’s Git integration guide](https://developers.cloudflare.com/pages/get-started/git-integration/) · [Pages limits](https://developers.cloudflare.com/pages/platform/limits/)

## Add a project later

Copy a project page in `public/projects/` to a descriptive filename. Update the document title, description, heading, case study, and next-project link. In `public/index.html`, copy a selected-work article and point it to the new page. When the project has evidence you’re ready to share, remove its planned entry from the workbench.
