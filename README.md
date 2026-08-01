# Girlfriend's Day Gift

A premium, personal digital love experience.

**Concept:** Every Line of Code Leads To You

## Quick start

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

## Personalize (important)

Edit one file: `src/config/giftConfig.js`

1. **Her name** — set `herName`
2. **Music** — put an `.mp3` in `public/music/background.mp3` (or change `musicUrl`)
3. **Photos** (optional) — add images to `public/photos/` and list them in `photos`
4. **Messages** — tweak the letter text

## Host on GitHub Pages

1. Create a new GitHub repository (example name: `girlfriend-day`)
2. In this project folder, run:

```bash
git init
git add .
git commit -m "Add Girlfriend's Day gift site"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

3. On GitHub: **Settings → Pages → Build and deployment**
   - Source: **GitHub Actions**
4. Wait for the **Deploy to GitHub Pages** workflow to finish
5. Your site will be at:

`https://YOUR_USERNAME.github.io/YOUR_REPO/`

If you add music, put the mp3 in `public/music/` before pushing so it deploys with the site.

## Secret easter egg

Press **Ctrl + Shift + L** anywhere after the gift opens.

## Build for production

```bash
npm run build
npm run preview
```

## Stack

- React + Vite
- Tailwind CSS v4
- Framer Motion
- canvas-confetti
