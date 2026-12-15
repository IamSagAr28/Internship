# Ultra-Detailed Deployment Walkthrough 🚀

Follow these exact steps to get your website live. I have already done the coding part; now you just need to move the files and point the domain.

---

### Step 1: ZIP your files for easy upload
Uploading 1,000 small files one by one is slow. It's better to ZIP them first.
1. Open your project folder: `c:\Users\sagar\OneDrive\Desktop\Solar\temp3`
2. Open the **`dist`** folder.
3. Select **ALL** files and folders *inside* `dist` (Ctrl+A).
4. Right-click and choose **Compress to ZIP file** (or "Send to > Compressed folder").
5. Name it something like `website.zip`.

---

### Step 2: Upload to HostingRaja (cPanel)
1. Log in to your **HostingRaja Client Area**.
2. Click on **cPanel** (or "Manage Hosting").
3. Look for the **"Files"** section and click on **File Manager**.
4. In the left sidebar, click on the **`public_html`** folder. (This is where your website lives).
5. If there are any default files (like `index.php` from the host), you can delete them.
6. Click **Upload** at the top.
7. Select the **`website.zip`** you created in Step 1.
8. Once uploaded (turns green), go back to File Manager.
9. Right-click `website.zip` and click **Extract**.
10. **CRITICAL HINT:** Make sure the files are directly inside `public_html`, not inside another `dist` folder. If they are in `public_html/dist/`, move them up to `public_html/`.

---

### Step 3: Fix GoDaddy Domain (DNS)
You need to tell GoDaddy that when someone types your domain, it should go to your HostingRaja server.

1. **Find your Nameservers:**
   - In your HostingRaja cPanel, look at the right sidebar under "General Information" for **Nameservers**.
   - They usually look like: `ns1.hostingraja.info` and `ns2.hostingraja.info`. Copy these.

2. **Go to GoDaddy:**
   - Log in to your **GoDaddy account**.
   - Go to **My Products** > find your **Domain**.
   - Click on **DNS** next to the domain.
   - Look for the **Nameservers** section (it might be at the bottom).
   - Click **Change** or **I'll use my own nameservers**.
   - Paste the two nameservers you got from HostingRaja.
   - Click **Save**.

---

### Step 4: The "Refresh" Fix (.htaccess)
I have already included a `.htaccess` file in your `dist` folder. 
**Hint:** If you don't see it in your cPanel File Manager after extracting:
1. Click **Settings** (top right of File Manager).
2. Check the box **"Show Hidden Files (dotfiles)"**.
3. Click Save.
4. You should now see `.htaccess`. This file makes sure that if someone refreshes the page on your site, it doesn't show a "404 Error".

---

### Step 5: Wait and Verify
- **DNS Propagation:** DNS changes (Step 3) are not instant. It can take 30 minutes to a few hours. 
- **Check Status:** You can use [whatsmydns.net](https://www.whatsmydns.net/) to see if your domain is pointing to the right place.
- **SSL (HTTPS):** HostingRaja usually provides a "Let's Encrypt" SSL certificate. In cPanel, look for **"SSL/TLS Status"** and click **Run AutoSSL** if your site shows "Not Secure".

---

### Important Hints Summary:
- **`public_html`**: This is the ONLY folder where your code works.
- **Hidden Files**: Don't forget to enable "Show Hidden Files" to see `.htaccess`.
- **Zip**: Always upload a ZIP and extract to save time and avoid errors.
- **Nameservers**: These are the most important part of connecting GoDaddy to HostingRaja.
