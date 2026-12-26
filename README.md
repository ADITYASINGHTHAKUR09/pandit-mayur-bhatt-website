# Pandit Mayur Bhatt — Hindu Priest & Vedic Ceremonies Website

A bright, calm, heritage-inspired website for **Pandit Mayur Bhatt**, built with **React + Vite + TypeScript + Tailwind CSS**.  
It supports **three full languages** — **English (`en-GB`)**, **Hindi (`हिन्दी`)**, and **Gujarati (`ગુજરાતી`)** — with an instant language switcher right at the top of every page.

---

## ✨ What's Included

- **Warm Spiritual Design**: Warm Ivory (`#FFF9EF`), Pure White (`#FFFFFF`), Saffron (`#E99528`), Deep Maroon (`#7A263A`), Antique Gold (`#C6A15B`), and Soft Green (`#71866A`).
- **3-Language Switching**: English, Hindi, and Gujarati across navigation, pages, 12 ceremony descriptions, booking form, validation messages, reviews, FAQs, footer, and SEO titles.
- **12 Puja & Ceremony Services**:
  1. Ganesh Puja & Sankalp
  2. Griha Pravesh & Vastu Puja
  3. Hindu Vedic Wedding (Vivah Sanskar)
  4. Satyanarayan Puja & Katha
  5. Namkaran (Baby Naming) Ceremony
  6. Vastu & Navgraha Shanti Havan
  7. Simant Sanskar (Baby Shower / Godh Bharai)
  8. Mundan Sanskar (Chaul Karma)
  9. Rudrabhishek & Mahamrityunjaya Jaap
  10. Business Opening & Office Puja
  11. Festival & Religious Ceremonies
  12. Special Pooja, Havan & Anushthan
- **Online Booking Form**: Validated request form with preferred language, date/time, payment preference, and instant confirmation screen with a WhatsApp link.
- **Verified Social Handles & Google Reviews**: Instagram, YouTube, Facebook, Google Reviews, and WhatsApp — with one-click **Copy** buttons and direct profile links.
- **Areas Covered & Photo Gallery**: London, Harrow, Wembley, Watford, Hertfordshire, Buckinghamshire, Leicester, and UK-wide coverage, plus Pandit Ji's real mandap photographs.
- **Legal Pages & Cookie Notice**: Privacy Policy (`/privacy`), Terms & Conditions (`/terms`), and a GDPR cookie preferences banner.
- **Local SEO Ready**: Includes Schema.org JSON-LD (`ProfessionalService` + `Person`) and geo meta tags in `index.html`.

---

## 🛠️ Easy Beginner Setup (Step-by-Step)

### Step 1: Install Node.js
Download and install the **LTS** version of Node.js from [https://nodejs.org](https://nodejs.org) (this automatically installs `npm` too).

To check it worked, open **Terminal** (Mac) or **PowerShell** (Windows) and run:
```bash
node -v
npm -v
```

### Step 2: Download This Project
```bash
git clone https://github.com/ADITYASINGHTHAKUR09/pandit-mayur-bhatt-website.git
cd pandit-mayur-bhatt-website
```

### Step 3: Install Packages
```bash
npm install
```

### Step 4: Start the Website on Your Computer
```bash
npm run dev
```
Open the link shown in the terminal (usually **`http://localhost:5173`**) in your browser.  
Any edits you save will update the browser automatically!

---

## ✏️ How to Edit Contact Info, Email, Phone, or Photos

All main details live in **simple, easy-to-find files**:

| What you want to change | File to edit |
|---|---|
| **Phone, WhatsApp, Email, Social links** | `src/data/siteConfig.ts` |
| **Puja services, prices & descriptions** | `src/data/services.ts` |
| **Website text (English, Hindi, Gujarati)** | `src/i18n/translations.ts` |
| **Google Reviews** | `src/data/reviews.ts` |
| **FAQs** | `src/data/faqs.ts` |
| **Photos** (portrait, hero, ceremonies) | `public/images/` |
| **SEO / Google structured data** | `index.html` |

> **Tip:** To replace a photo, just put your new image in `public/images/` with the same file name (for example `pandit-portrait.jpg`) and refresh the page!

### Current Contact Config (`src/data/siteConfig.ts`)
- **Email:** `mayurbhatt51@gmail.com`
- **Instagram:** `@hindu_priest_mayur_bhatt`
- **YouTube:** `@mayurbhatt309`
- **Facebook:** `Pandit Mayur Bhatt`
- **Google Reviews:** `https://share.google/SUgFaKJmrxn7CsrHu`
- **Phone / WhatsApp:** Currently a placeholder (`+44 7700 900123`) — update `phoneDisplay`, `phoneHref`, `whatsappNumber`, and the WhatsApp `url` inside `src/data/siteConfig.ts` when ready.

---

## 🚀 How to Deploy Live (Free & Easy)

### Option A: Deploy on Vercel (Recommended — 2 Minutes)
1. Go to [https://vercel.com](https://vercel.com) and sign in with **GitHub**.
2. Click **Add New… → Project**.
3. Select this repository (`pandit-mayur-bhatt-website`) and click **Import**.
4. Vercel automatically detects **Vite**:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**. In about 1 minute, you'll get a live `https://...vercel.app` link!
6. *(Optional)* In Vercel **Settings → Domains**, connect a custom domain (e.g. `panditmayurbhatt.co.uk`).

### Option B: Deploy on Netlify
1. Go to [https://netlify.com](https://netlify.com) and sign in with **GitHub**.
2. Click **Add new site → Import an existing project**.
3. Choose this repository.
4. Confirm:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**.

### Important Note About Page Refresh on Hosting
Because this app uses React Router paths like `/services`, `/about`, `/contact`, and `/book`, both **Vercel** and **Netlify** work smoothly when configured for SPA fallback:
- For **Vercel**, a `vercel.json` file is already included in this repo.
- For **Netlify**, a `public/_redirects` file (`/* /index.html 200`) is already included.

---

## 🧪 Building & Checking Before You Deploy

To verify there are no TypeScript or build errors:
```bash
npm run build
```
To preview the exact production build locally:
```bash
npm run preview
```

---

## 📁 Project Structure

```
├── index.html                 # Fonts, title, meta tags & Google JSON-LD SEO
├── public/
│   ├── _redirects             # Netlify SPA routing fallback
│   └── images/                # Real Pandit Ji photos & ritual imagery
├── src/
│   ├── components/            # Navbar, Footer, LanguageSelector, ServiceCard, CookieBanner
│   ├── context/               # Booking state (localStorage preview)
│   ├── data/                  # siteConfig.ts, services.ts, reviews.ts, faqs.ts
│   ├── i18n/                  # English (en-GB), Hindi (hi), Gujarati (gu) translations
│   ├── pages/                 # Home, About, Services, ServiceDetail, Booking, Contact, Privacy, Terms
│   ├── types/                 # Shared TypeScript interfaces
│   ├── App.tsx                # Routes & layout
│   └── index.css              # Fonts & spiritual theme styling
└── vercel.json                # Vercel SPA routing fallback
```

---

## 💡 Future Upgrade Ideas
- **Real Email Notifications**: Connect the Booking and Contact forms to **Formspree**, **Resend**, or **EmailJS** so every booking emails `mayurbhatt51@gmail.com` automatically.
- **Online Card Payments**: Connect **Stripe Checkout** via a serverless function for live booking deposits.
- **Re-enable Admin Dashboard**: `src/pages/AdminPage.tsx` is still kept safely in the repository if you ever want to turn it back on later.

---

Built by **ADITYASINGH THAKUR**
