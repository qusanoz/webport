# How to make your portfolio a real website

Your project lives in:

**`c:\Users\User\portfolio`**

Follow these steps so your portfolio is online and others can open it (not just on localhost).

---

## Step 1: Put the project on GitHub

1. Create an account at **github.com** if you don’t have one.
2. Create a **new repository** (e.g. name: `portfolio` or `my-links`). Do **not** add a README.
3. Open **PowerShell** and run:

```powershell
cd c:\Users\User\portfolio
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Replace:
- `YOUR_USERNAME` → your GitHub username  
- `YOUR_REPO_NAME` → the repository name you chose (e.g. `portfolio`)

---

## Step 2: Deploy with Vercel (free)

1. Go to **vercel.com** and sign in with **GitHub**.
2. Click **“Add New…”** → **“Project”**.
3. **Import** the repository you just pushed (e.g. `portfolio`).
4. Leave all settings as they are (Vercel detects Next.js). Click **Deploy**.
5. Wait 1–2 minutes. Vercel will show a URL like:
   - **`https://portfolio-xxxx.vercel.app`**

That URL is your **live website**. Anyone can open it.

---

## Step 3: Share your link

- Your portfolio is the **home page**, so share:
  - **`https://portfolio-xxxx.vercel.app`**
  - (or your custom domain if you add one in Vercel → Project → Settings → Domains)

---

## Step 4: Update the site later

1. Edit your project (e.g. change `src\lib\portfolio\config.ts`).
2. In PowerShell:

```powershell
cd c:\Users\User\portfolio
git add .
git commit -m "Update portfolio"
git push
```

Vercel will automatically rebuild and update the site. No need to redeploy by hand.

---

## Optional: Custom domain

In Vercel: open your project → **Settings** → **Domains** → add your domain and follow the instructions (DNS records, etc.).

---

**Summary:**  
**1)** Push `c:\Users\User\portfolio` to GitHub.  
**2)** In Vercel, import that repo and deploy.  
**3)** Use the URL Vercel gives you as your live portfolio.
