# Portfolio — link-in-bio website

This folder is a **standalone portfolio project**. Everything for your link-in-bio site lives here.

**Full path on your PC:**  
`c:\Users\User\portfolio`

---

## What’s inside

| Path | What it is |
|------|------------|
| `src/app/page.tsx` | The main page (your portfolio). |
| `src/lib/portfolio/config.ts` | **Edit this** to change name, bio, avatar, links, and theme. |
| `src/components/portfolio/PortfolioLink.tsx` | Link button component. |
| `public/` | Put your profile photo here as `avatar.png` (then set `avatar: "/avatar.png"` in config). |
| `DEPLOY.md` | Step-by-step: how to put the site online so others can see it. |

---

## Run locally

```bash
cd c:\Users\User\portfolio
npm install
npm run dev
```

Open **http://localhost:3000** — that’s your portfolio.

---

## Customize

1. Open **`src/lib/portfolio/config.ts`**.
2. Change `profile` (name, username, bio, avatar path).
3. Edit `links` (add/remove/change titles and URLs).
4. Set `theme` to one of: `"minimal"`, `"glass"`, `"gradient"`, `"mono"`, `"warm"`.
5. Optionally set `accentColor` to a hex (e.g. `"#22c55e"`).

No other code changes needed.

---

## Make it a real website (so others can see it)

See **DEPLOY.md** for the full guide: push this folder to GitHub, then connect it to Vercel (or Netlify). You’ll get a URL like `https://your-portfolio.vercel.app` that anyone can open.
