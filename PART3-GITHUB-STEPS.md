# Part 3: Put Your Code on GitHub — Simple Steps

You're on GitHub and registered. Do these in order.

---

## Step A: Create a new repository (on the GitHub website)

1. On GitHub, click the **green "New"** button (or the **+** at the top right → **New repository**).

2. Fill in:
   - **Repository name:** `valentine-website` (or any name, no spaces)
   - **Description:** leave empty or write "Valentine website"
   - **Public** should be selected
   - **Do NOT check** "Add a README file"
   - Leave everything else as default

3. Click **Create repository**.

4. You'll see a page that says "Quick setup — if you've done this kind of thing before".  
   **Leave this page open** — you'll need the repository URL. It looks like:
   ```text
   https://github.com/YOUR_USERNAME/valentine-website.git
   ```
   Replace `YOUR_USERNAME` with your actual GitHub username (e.g. if your username is "david2024", it's `https://github.com/david2024/valentine-website.git`).

---

## Step B: Install Git on your computer (if you haven't)

1. Go to: **https://git-scm.com/download/win**
2. Download and run the installer.
3. Use the default options (just click Next).
4. When it's done, **close and reopen** Cursor/terminal so Git is recognized.

---

## Step C: Open terminal in your project folder

1. In Cursor, open the terminal: **Terminal → New Terminal** (or press `` Ctrl+` ``).
2. If you're not in the project folder, type:
   ```bash
   cd "d:\4c02add7-fd97-48a8-8921-27d09fad7e9b"
   ```
   and press Enter.

---

## Step D: Run these commands one by one

Copy and run each line, then press Enter. Wait for each to finish before the next.

**1. Turn this folder into a Git repo:**
```bash
git init
```

**2. Stage all files:**
```bash
git add .
```

**3. Save a first version (commit):**
```bash
git commit -m "Valentine website"
```

**4. Connect to your GitHub repo**  
Replace `YOUR_USERNAME` and `valentine-website` with your GitHub username and repo name:
```bash
git remote add origin https://github.com/YOUR_USERNAME/valentine-website.git
```
Example: if your username is `david2024`, use:
```bash
git remote add origin https://github.com/david2024/valentine-website.git
```

**5. Name your branch "main":**
```bash
git branch -M main
```

**6. Push your code to GitHub:**
```bash
git push -u origin main
```

- If a window opens asking you to sign in to GitHub, sign in.
- If it asks for username and password: use your GitHub **username** and a **Personal Access Token** (not your normal password). To create a token: GitHub → Settings → Developer settings → Personal access tokens → Generate new token. Give it a name, check "repo", then use the token as the password.

---

## Step E: Check that it worked

1. Go back to your repository on GitHub (refresh the page).
2. You should see your files: `src`, `package.json`, `index.html`, etc.

If you see your files, **Part 3 is done.** Next is Part 4 (deploy on Vercel to get your live link).
