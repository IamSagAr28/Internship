# 🚀 Hostinger Deployment Guide with MySQL Admin Panel Database

This guide will walk you through deploying **WorldNest Holidays** to a **Hostinger Web Hosting Account** with a **MySQL Database for the Admin Panel**.

---

## 📦 What is Included in Your Bundle:

- 🟢 **Frontend**: React 19 SPA built with Vite (`dist/index.html` & `dist/assets/`).
- 🟢 **Apache Configuration**: `.htaccess` pre-configured for React Router SPA routes.
- 🟢 **Database Schema**: `database.sql` (Ready for phpMyAdmin import with 17 packages, blogs, gallery items, destinations, inquiries, & admin settings pre-loaded).
- 🟢 **Backend API**: PHP PDO REST API (`api/config.php`, `api/db.php`, `api/api.php`) connecting your Admin Panel to Hostinger MySQL.
- 🟢 **Ready Zip File**: `hostinger_deployment.zip` in your project folder!

---

## 🛠️ Step 1: Create MySQL Database in Hostinger hPanel

1. Log in to your **Hostinger Account** and go to **hPanel** (`https://hpanel.hostinger.com`).
2. In the left sidebar or dashboard, click **Databases** ➔ **MySQL Databases**.
3. Under **Create a New MySQL Database and Database User**:
   - **Database Name**: Enter a name (e.g. `u123456789_worldnest`)
   - **MySQL Username**: Enter a username (e.g. `u123456789_admin`)
   - **Password**: Set a strong password.
4. Click **Create**.
5. **Note down your Database Name, Username, and Password** for Step 3.

---

## 🗄️ Step 2: Import `database.sql` in phpMyAdmin

1. On the same Hostinger **MySQL Databases** page, scroll down to **List of Current MySQL Databases And Users**.
2. Next to your newly created database, click **Enter phpMyAdmin** (or **phpMyAdmin** link).
3. In phpMyAdmin, click on your database name on the left sidebar.
4. Click the **Import** tab in the top navigation bar.
5. Click **Choose File** and select `database.sql` (located in your project root or inside `hostinger_deployment.zip`).
6. Scroll down and click **Go** (or **Import**).
7. ✅ You should see a success message and **6 tables** created:
   - `packages`
   - `blogs`
   - `gallery`
   - `destinations`
   - `inquiries`
   - `settings`

---

## ⚙️ Step 3: Configure Database Credentials in `api/config.php`

Before or after uploading files to Hostinger, update `api/config.php` with your Hostinger database details:

```php
<?php
// Hostinger MySQL Host (Keep as 'localhost')
define('DB_HOST', 'localhost');

// Your Hostinger Database Name (from Step 1)
define('DB_NAME', 'u123456789_worldnest');

// Your Hostinger Database User (from Step 1)
define('DB_USER', 'u123456789_admin');

// Your Hostinger Database Password (from Step 1)
define('DB_PASS', 'YourHostingerDBPassword123!');

define('CORS_ORIGIN', '*');
```

---

## 📤 Step 4: Upload Website Files to Hostinger `public_html`

1. In **Hostinger hPanel**, go to **Files** ➔ **File Manager**.
2. Click **Access Files of [your domain]** and open the `public_html` folder.
3. If there are any default files inside `public_html` (like `default.php`), delete or backup them.
4. Click the **Upload** button (top right icon) and select `hostinger_deployment.zip` from your computer.
5. Once uploaded, right-click `hostinger_deployment.zip` in File Manager and click **Extract**.
6. Extract directly to `public_html` (or `.`).
7. Make sure the files inside `public_html` look like this:
   ```
   public_html/
   ├── api/
   │   ├── config.php
   │   ├── db.php
   │   └── api.php
   ├── assets/
   │   ├── index-xxxx.css
   │   └── index-xxxx.js
   ├── .htaccess
   ├── database.sql
   ├── index.html
   ├── logo.png
   └── robots.txt
   ```

---

## 🔐 Step 5: Test & Access Admin Panel

1. **Visit your domain**: `https://yourdomain.com`
2. **Access Admin Panel**: `https://yourdomain.com/admin` or `https://yourdomain.com/admin/login`
3. **Default Credentials**:
   - **Username**: `admin`
   - **Password**: `admin123`
4. **Test Database Syncing**:
   - Try adding a new package, editing prices, or changing website settings in the Admin Panel.
   - Everything is saved instantly into your **Hostinger MySQL Database**!
5. **Change Admin Password**:
   - In Admin Panel ➔ **Settings** tab, update the Admin Password to your preferred secure password and click **Save Settings**.

---

## 💡 Troubleshooting & FAQ

- **Q: 404 Error when refreshing inner pages like `/packages` or `/admin`?**
  - **Fix**: Ensure `.htaccess` file was uploaded and is located directly inside `public_html`. (Enable "Show Hidden Files" in Hostinger File Manager if not visible).
- **Q: Database Connection Error when logging in?**
  - **Fix**: Double check `api/config.php`. Verify `DB_NAME`, `DB_USER`, and `DB_PASS` match your Hostinger hPanel MySQL Database exactly.
- **Q: How to reset database data?**
  - **Fix**: Go to phpMyAdmin in Hostinger hPanel and re-import `database.sql`.

🎉 **Your website and Admin Panel Database are ready for deployment on Hostinger!**
