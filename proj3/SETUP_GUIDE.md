# Free Consultant Form - Setup Guide

## LOCAL DEVELOPMENT (Current Setup)

### Step 1: Create Local Database

1. Open **phpMyAdmin** (usually at `http://localhost/phpmyadmin`)
2. Copy all the SQL code from `setup_database.sql`
3. Go to **SQL** tab and paste the code
4. Click **Go**
5. Database `limat_consultant` is created with `free_consultations` table ✅

### Step 2: Test the Form

1. Run your React app: `npm run dev`
2. Go to homepage
3. Fill out the "Get a Free Consultant" form
4. Submit
5. Data should appear in your local `limat_consultant` database

### Step 3: View Submissions

1. Go to phpMyAdmin
2. Select database: `limat_consultant`
3. Select table: `free_consultations`
4. You'll see all submissions

---

## DEPLOYMENT TO NEW DOMAIN

When you deploy to your new domain/hosting:

### Step 1: Update PHP Credentials

Edit `/Admin/free_consultant.php` and replace:

```php
$servername = "localhost";
$username = "root";           // Change this
$password = "";               // Change this
$dbname = "limat_consultant"; // Change this
```

With your new hosting credentials:

```php
$servername = "localhost";
$username = "new_username";     // Your new hosting username
$password = "new_password";     // Your new hosting password
$dbname = "new_database_name";  // Your new database name
```

### Step 2: Create Database on New Hosting

1. Login to your new hosting cPanel
2. Go to phpMyAdmin
3. Run the SQL from `setup_database.sql` to create the table
4. Done! ✅

### Step 3: Update React Form Endpoint (if needed)

The form currently submits to:
```
https://www.limatsoftsolutions.co.in/Admin/free_consultant.php
```

If deploying to a new domain, update in `FreeConsultantForm.tsx`:
```typescript
const response = await fetch('https://your-new-domain.com/Admin/free_consultant.php', {
```

---

## FILE LOCATIONS

- **React Component:** `src/app/components/FreeConsultantForm.tsx`
- **PHP API:** `Admin/free_consultant.php`
- **Database Setup:** `Admin/setup_database.sql`

---

## FEATURES

✅ Collects: Name, Email, Phone, Service, Project Details
✅ Validates all required fields
✅ Prevents duplicate submissions (requires new page load)
✅ Success/error messages
✅ Mobile responsive
✅ Professional design

---

## TROUBLESHOOTING

**Issue:** Form shows "Database connection failed"
- **Solution:** Check PHP credentials in `free_consultant.php`

**Issue:** Form submits but data not appearing
- **Solution:** Check database table exists: `free_consultations`

**Issue:** CORS error in browser console
- **Solution:** Check `Access-Control-Allow-Origin` header in PHP file

---

**Questions?** Let me know!
