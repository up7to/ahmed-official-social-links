# Ahmed ABO IBRAHIM – Official Social Links

A modern, responsive dark-mode personal social links website built with **React**, **Vite**, **TypeScript**, and **Tailwind CSS**.  
It supports **English (LTR)** and **Arabic (RTL)** switching, offline **QR code generation**, one-tap **copy link**, **native share**, SEO/Open Graph metadata, and free static deployment on **GitHub Pages**.

No backend, no database, no Firebase, no authentication, and no paid APIs are required.

---

## Features

- Dark navy and obsidian design with subtle blue accents and glassmorphism
- Responsive layout tailored for both mobile and desktop screens
- Full Arabic (`RTL`) and English (`LTR`) language switcher with saved preference
- Central editable configuration file at `src/data/socialLinks.ts`
- Automatically displays only links where `enabled: true` and the URL is valid
- Copy website link button with accessible feedback
- Native browser share button (with automatic clipboard fallback when unavailable)
- Offline QR code modal with PNG download
- SEO meta tags, Open Graph tags, Twitter/X card tags, custom SVG favicon, and JSON-LD `Person` schema
- Pre-configured for free **GitHub Pages** deployment (`base: './'` + GitHub Actions workflow)

---

## Active Social Platforms

Configured in `src/data/socialLinks.ts`:

- **Facebook** (`enabled: true`)
- **Instagram** (`enabled: true`)
- **YouTube** (`enabled: true`)
- **WhatsApp** (`enabled: true`)
- **Telegram** (`enabled: true`)
- **X** (`enabled: true`)

Future platforms kept disabled (`enabled: false`, empty URL) until real links are ready:

- **TikTok**
- **Snapchat**
- **LinkedIn**

---

## Windows Setup Instructions

### 1. Install Prerequisites

1. **Node.js (LTS version)** — Download and install from [https://nodejs.org/](https://nodejs.org/).
2. **Git for Windows** — Download and install from [https://git-scm.com/download/win](https://git-scm.com/download/win).
3. **Visual Studio Code** (recommended) — [https://code.visualstudio.com/](https://code.visualstudio.com/).

Verify Node.js and Git in **PowerShell** or **Command Prompt**:

```powershell
node -v
npm -v
git --version
```

### 2. Install Dependencies

Open PowerShell inside the project folder and run:

```powershell
npm install
```

### 3. Run Locally

```powershell
npm run dev
```

Open the local URL shown in the terminal (for example `http://localhost:3000`).

### 4. Build & Preview Production Bundle

```powershell
npm run build
npm run preview
```

The production static website will be generated in the `dist/` folder.

### 5. Run Unit Tests

```powershell
npx tsx --test src/utils/links.test.ts
```

---

## How to Edit Your Profile & Links

Open `src/data/socialLinks.ts`:

- **Name & Bio**: Edit `nameEn`, `nameAr`, `bioEn`, and `bioAr` inside `profileConfig`.
- **Profile Image**:
  1. Save your photo inside the `public/` folder (for example `public/profile.jpg`).
  2. Set `avatarUrl: './profile.jpg'` inside `profileConfig`.
  3. Leave `avatarUrl: ''` to keep the built-in dark navy placeholder crest.
- **Fixed Website URL (optional)**: Set `canonicalUrlOverride` to your live GitHub Pages URL (e.g., `'https://YOUR-USERNAME.github.io/YOUR-REPO/'`) if you want shared links and QR codes to always point to that exact address.
- **Enable TikTok, Snapchat, or LinkedIn later**:
  1. Find the platform in the `socialLinks` array.
  2. Paste your real `https://...` profile URL into `url`.
  3. Update `handle` with your username.
  4. Change `enabled: false` to `enabled: true`.

---

## Free GitHub Pages Deployment (Windows)

This project already includes:
- Relative Vite asset paths (`base: './'` in `vite.config.ts`)
- `public/.nojekyll`
- Automated workflow at `.github/workflows/deploy.yml`

### Step 1: Create a GitHub Repository

1. Go to [https://github.com/new](https://github.com/new).
2. Create a **Public** repository (for example, `social-links`).
3. Do not initialize it with a README if you already have this project folder.

### Step 2: Push Your Code from Windows PowerShell

Inside your project folder:

```powershell
git init
git add .
git commit -m "Initial commit: Ahmed ABO IBRAHIM social links"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

Replace `YOUR-USERNAME` and `YOUR-REPO` with your GitHub username and repository name.

### Step 3: Enable GitHub Pages

1. Open your repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Go to the **Actions** tab and wait for **Deploy to GitHub Pages** to finish.
5. Your site will be live at:
   `https://YOUR-USERNAME.github.io/YOUR-REPO/`

Every time you edit `src/data/socialLinks.ts` and run:

```powershell
git add .
git commit -m "Update social links"
git push
```

GitHub Pages will automatically rebuild and update your website for free.

---

## License

© 2026 Ahmed ABO IBRAHIM.
