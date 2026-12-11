# Nirob — Photography Portfolio

## Launch it on GitHub Pages
1. Create a new GitHub repo (e.g. `portfolio`).
2. Upload all these files (`index.html`, `style.css`, `app.js`, `photos.json`, `images/` folder) to the repo.
3. Repo → Settings → Pages → Source: `main` branch, `/ (root)` → Save.
4. Your site goes live at `https://<your-username>.github.io/<repo-name>/`.

## Add a new photo (no coding needed)
1. Upload the image file into the `images/` folder in the repo (drag and drop on GitHub, or "Add file → Upload files").
2. Open `photos.json`, click the pencil (Edit) icon on GitHub.
3. Copy one block and paste it at the top of the list, then change the values:

```json
{
  "src": "images/your-new-photo.jpg",
  "title": "Shoot Title",
  "shootType": "Portrait",
  "date": "2026-12-11",
  "location": "Where it was shot",
  "description": "One line about the shoot."
}
```

4. Commit the change. The site updates automatically — no need to touch the HTML/CSS/JS ever again.

`shootType` can be anything you want (Portrait, Convocation, Event, Wedding...) — the filter buttons on the site are generated automatically from whatever values appear in `photos.json`.

## Before going live
- Replace the placeholder photo entries in `photos.json` with real shoots.
- Replace `your-email@example.com` in `index.html` with your real contact (email, WhatsApp, or Instagram link).
