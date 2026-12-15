# SEO-Safe HostingRaja / cPanel Deployment Guide

This guide ensures you deploy all new features (including the new **Mortgage & Debt-to-Income Calculator**) to **HostingRaja / cPanel** **WITHOUT overwriting or losing any SEO team updates, live database changes, or uploaded media**.

---

## 🔒 Mandatory Safety Rules (DO NOT SKIP)

To prevent losing live SEO work done by your team:
1. **DO NOT overwrite your live `.env` file**: Your live `.env` contains your production database credentials, APP_KEY, and live mail settings.
2. **DO NOT re-import `database_backup.sql` over your live database**: Your live database on HostingRaja already contains all live listings, blog posts, meta tags, and SEO team database edits!
3. **DO NOT overwrite your live `sitemap.xml` or `robots.txt`**: If your SEO team updated these directly on the live server, keep the server versions.
4. **DO NOT delete or overwrite your live `public/uploads/` or `storage/app/public/` folders**: These contain live photos uploaded by your team or clients.

---

## 🚀 Step-by-Step Deployment Instructions

### Step 1: Upload the Deployment ZIP
1. Log into your **HostingRaja cPanel**.
2. Open **File Manager** and navigate to your website root directory (usually `public_html`).
3. Click **Upload** and upload `sellwithgurvinder_hostingraja_deploy.zip`.

### Step 2: Extract Files
1. Right-click `sellwithgurvinder_hostingraja_deploy.zip` in cPanel File Manager and click **Extract**.
2. If cPanel asks whether to overwrite existing files:
   - Allow extracting updated template files (`resources/views/calculator.blade.php`, `resources/views/header.blade.php`, `public/assets/js/mortgage-calculator.js`, `public/assets/js/script.js`, etc.).
   - **Ensure you DO NOT replace `.env`, `sitemap.xml`, or `robots.txt`** if your SEO team modified them on the live server.

### Step 3: Clear Laravel View & Route Caches (In cPanel or Terminal)
If you have SSH or cPanel Terminal access, run:
```bash
php artisan view:clear
php artisan config:clear
php artisan route:clear
```
*(Or simply delete the temporary cached files inside `storage/framework/views/` in cPanel File Manager so Laravel reloads the new Blade templates immediately).*

---

## 📁 Key Files Updated in this Release:
- `resources/views/calculator.blade.php` (Mortgage & DTI Calculator views + Full-width layout boundary fix)
- `resources/views/header.blade.php` (Always-active Google Translate script + Mobile menu language switcher)
- `public/assets/js/mortgage-calculator.js` (DTI Calculation Engine, Risk Meter, & Net Deficit handling)
- `public/assets/js/script.js` & `assets/js/script.js` (Multi-device Google Translate synchronization)
