# Deployment Guide: HostingRaja & GoDaddy

This guide outlines the steps to deploy your website to your HostingRaja server and connect your GoDaddy domain.

## Prerequisites
- HostingRaja account details (FTP/SFTP or cPanel access).
- GoDaddy account access to manage DNS.

---

## Step 1: Prepare the Build
I have already generated the production files for you. They are located in the `dist` directory.
I also added a `.htaccess` file to ensure your website's routing works correctly on the HostingRaja server.

---

## Step 2: Upload Files to HostingRaja
You need to upload the contents of the `dist` folder to your server's public directory (usually `public_html`).

### Method A: Using cPanel File Manager (Recommended)
1. Log in to your **HostingRaja cPanel**.
2. Open **File Manager**.
3. Navigate to the `public_html` directory.
4. Upload all files and folders from the local `dist` directory here.
   - *Tip: Zip the contents of `dist` locally, upload the zip, and extract it on the server.*

### Method B: Using FTP (FileZilla)
1. Connect to your server using the FTP credentials provided by HostingRaja.
2. Drag and drop everything *inside* the `dist` folder to the `public_html` folder on your server.

---

## Step 3: Connect GoDaddy Domain
You need to point your GoDaddy domain to HostingRaja.

1. **Get Nameservers**: Log in to HostingRaja and find your "Nameservers" (usually look like `ns1.hostingraja.in` and `ns2.hostingraja.in`).
2. **Update GoDaddy DNS**:
   - Log in to **GoDaddy**.
   - Go to **Manage DNS** for your domain.
   - Find the **Nameservers** section and click **Change**.
   - Enter the Nameservers provided by HostingRaja.
3. **Wait for Propagation**: It can take anywhere from a few minutes to 24 hours for DNS changes to take effect globally.

---

## Step 4: Verify Deployment
Once DNS has propagated, visit your domain in the browser. Your website should be live!

> [!NOTE]
> If you see a "404 Not Found" error when refreshing sub-pages, the `.htaccess` file I added will solve this by redirecting all traffic to `index.html`.
