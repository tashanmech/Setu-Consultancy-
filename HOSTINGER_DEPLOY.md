# Deploying Setu Consultancy to Hostinger

This site compiles into a fast, static website inside the `dist/` folder and connects directly from the browser to your Supabase project (`aqsruphlundreztriscq`).

## Option 1: Upload to Hostinger Shared / Web Hosting (`public_html`)

1. Build the production bundle locally (or download the built `dist/` folder):
   ```bash
   npm install
   npm run build
   ```
2. Open **Hostinger hPanel → Websites → Manage → File Manager**.
3. Navigate to `public_html/`.
4. Remove any default placeholder file (`default.php` or `index.html`).
5. Upload **all contents inside `dist/`** directly into `public_html/` (including the hidden `.htaccess` file, `index.html`, and the `assets/` folder).
   - Tip: If uploading a `.zip`, zip the *contents* of `dist/` (not the `dist` folder itself) and extract inside `public_html/`.
6. In **Hostinger hPanel → Security → SSL**, ensure **Force HTTPS** is turned **ON**.

## Option 2: Deploy via Hostinger Git / Web App (Node.js / Static)

If you push this project to GitHub and connect it to Hostinger:
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables (optional override):**
  - `VITE_SUPABASE_URL` = `https://aqsruphlundreztriscq.supabase.co`
  - `VITE_SUPABASE_PUBLISHABLE_KEY` = `your-supabase-publishable-key`

## Pre-Launch Checklist

- Run `supabase/schema.sql` once in your **Supabase SQL Editor** so the `public.inquiries` table and Row Level Security policies exist.
- Replace `your@email.com` in `src/data/siteData.ts` with your real business email (and update the LinkedIn link in `src/App.tsx`), then run `npm run build` again before uploading.
- Test one inquiry on your live domain and verify it appears under **Supabase → Table Editor → `inquiries`**.
