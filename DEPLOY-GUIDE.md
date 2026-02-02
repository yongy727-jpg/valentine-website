# Step-by-Step Guide: Publish Your Valentine Website

Follow these steps in order. You'll have a live link to send to your crush.

---

## Part 1: Build Your Website (Do This First)

1. **Open a terminal** in your project folder (or use the one in Cursor).

2. **Run the build command:**
   ```bash
   npm run build
   ```
   - Wait until it finishes (you'll see "built in X ms").
   - A folder named `dist` will appear—that's your ready-to-publish site.

---

## Part 2: Create a GitHub Account (If You Don't Have One)

1. Go to **https://github.com**
2. Click **Sign up**
3. Enter email, password, and username
4. Verify your email if asked

---

## Part 3: Put Your Code on GitHub

1. **Install Git** (if you don't have it):
   - Download: https://git-scm.com/download/win
   - Run the installer (default options are fine)

2. **Open terminal** in your project folder: `d:\4c02add7-fd97-48a8-8921-27d09fad7e9b`

3. **Initialize and commit:**
   ```bash
   git init
   git add .
   git commit -m "Valentine website"
   ```

4. **Create a new repo on GitHub:**
   - Go to https://github.com/new
   - Repository name: e.g. `valentine-website` (no spaces)
   - Leave "Add a README" **unchecked**
   - Click **Create repository**

5. **Connect and push** (replace `YOUR_USERNAME` and `valentine-website` with your GitHub username and repo name):
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/valentine-website.git
   git branch -M main
   git push -u origin main
   ```
   - When asked, sign in with your GitHub account (browser or token).

---

## Part 4: Deploy on Vercel (Get Your Live Link)

1. Go to **https://vercel.com**
2. Click **Sign Up** and choose **Continue with GitHub**
3. Authorize Vercel to use your GitHub account
4. Click **Add New...** → **Project**
5. Find your repo (e.g. `valentine-website`) and click **Import**
6. **Settings** (usually correct already):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
7. Click **Deploy**
8. Wait 1–2 minutes. When it says **Congratulations**, your site is live.

9. **Copy your link:**
   - Click **Visit** or copy the URL (e.g. `https://valentine-website-xxx.vercel.app`)
   - This is the link you'll send to your crush.

---

## Part 5: Send the Link to Your Crush

- **Text:** "Hey, I made something for you 😊 [paste your link]"
- **WhatsApp / Instagram:** Send the link with a short message like above.

When she opens the link on her phone, the site will look good and fit the screen. When she clicks **"Yes, I will!"** you'll get a notification in your Discord.

---

## Quick Checklist

- [ ] Run `npm run build`
- [ ] Create GitHub account (if needed)
- [ ] Create new repo on GitHub
- [ ] Run `git init`, `git add .`, `git commit -m "Valentine website"`
- [ ] Run `git remote add origin ...` and `git push -u origin main`
- [ ] Sign up at vercel.com with GitHub
- [ ] Import your repo and Deploy
- [ ] Copy the live URL and send it to your crush

---

## If Something Goes Wrong

- **Build fails:** Make sure you're in the project folder and ran `npm install` before.
- **Git push asks for login:** Use GitHub's "Personal Access Token" instead of password: GitHub → Settings → Developer settings → Personal access tokens.
- **Vercel build fails:** Double-check Build Command is `npm run build` and Output Directory is `dist`.

You've got this. Good luck! 💕
