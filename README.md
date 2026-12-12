# The Silent Shutter (@tss.nirav) — Photography Portfolio

## Launch it on GitHub Pages
1. Upload all these files (`index.html`, `style.css`, `app.js`, `photos.json`, `images/` folder) to your repo.
2. Repo → Settings → Pages → Source: `main` branch, `/ (root)` → Save.
3. Your site goes live at `https://<your-username>.github.io/<repo-name>/`.

## Add your logo
Upload your logo file into `images/` and name it exactly `logo.png`.
It will show up automatically in the header — if it's missing, the header just shows the text "TSS" instead, so the site never breaks.

## How the work section is organized
There are 4 fixed categories (tabs): **Convocation, Portrait, Tournament, Wild Shoot**.

- **Convocation** and **Portrait** are client-based: each one has a list of clients, and clicking a client opens that client's own photo album.
- **Tournament** and **Wild Shoot** are flat galleries: photos go straight into the grid, no client step.

All of this lives in `photos.json`. Edit it on GitHub (pencil icon) — no coding needed.

### Add a new client (Convocation / Portrait)
Find the right category's `"clients"` list and add a new block:

```json
{
  "name": "Client's Name",
  "date": "2026-12-11",
  "cover": "images/your-cover-photo.jpg",
  "photos": [
    { "src": "images/photo1.jpg", "caption": "One line about this photo" },
    { "src": "images/photo2.jpg", "caption": "Another photo" }
  ]
}
```
Upload the cover photo + all photos into `images/` first, then reference them by filename above.

### Add a new photo (Tournament / Wild Shoot)
Find the category's `"photos"` list and add:

```json
{ "src": "images/your-photo.jpg", "title": "Shoot Title", "date": "2026-12-11", "location": "Where it was shot" }
```

### Change your Instagram / Facebook link
At the very top of `photos.json`, edit the `"brand"` block:

```json
"brand": {
  "name": "The Silent Shutter",
  "shortName": "TSS",
  "handle": "@tss.nirav",
  "instagram": "https://instagram.com/tss.nirav",
  "facebook": "https://facebook.com/tss.nirav"
}
```

## Before going live
- Replace the sample client/photo entries with your real work.
- Add your real `images/logo.png`.
- Double check the Instagram/Facebook URLs in `photos.json` are correct.
