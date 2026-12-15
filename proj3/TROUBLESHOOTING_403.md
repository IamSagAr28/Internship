# Troubleshooting 403 Forbidden Error

A `403 Forbidden` error generally means the server understands the request but refuses to authorize it. Since you are on cPanel with LiteSpeed, here are the steps to fix this.

## 1. Check File Location (Missing Index File)
The most common cause is that the server cannot find an `index.html` or `index.php` file in the `public_html` folder.

1.  Open **cPanel File Manager**.
2.  Navigate to `public_html`.
3.  **Ensure there is an `index.html` file directly inside `public_html`.**
    *   If you uploaded your project inside a subfolder (e.g., `public_html/proj3/`), the main site will give a 403. You need to move the files *out* of `proj3` and into `public_html`.
4.  **Important:** For a React/Vite app, you should be uploading the contents of the `dist` folder (created after running `npm run build`), NOT the source code folder.

## 2. Check File & Folder Permissions
Incorrect permissions will cause the server to block access for security reasons.

1.  In **cPanel File Manager**, look at the **Permissions** column.
2.  **Folders** (like `public_html`, `assets`) should be set to `755`.
3.  **Files** (like `index.html`, `.css`, `.js`) should be set to `644`.
4.  If they are different (e.g., `000` or `777`), right-click the file/folder -> **Change Permissions** and correct them.

## 3. Check .htaccess File
A corrupt or restrictive `.htaccess` file can block access.

1.  In File Manager, ensure you can see hidden files (Settings -> Show Hidden Files).
2.  Look for `.htaccess` in `public_html`.
3.  Try **renaming** it to `.htaccess_bak` temporarily.
4.  Reload your website. If it works, the issue is in the `.htaccess` file code.

## 4. IP Blocking
Sometimes security plugins or LiteSpeed itself blocks an IP if there were too many failed login attempts or suspicious requests.

*   Try accessing the site from a different network (like mobile data). If it works there, your IP is blocked. You can unblock it in cPanel under "IP Blocker" or ask support.

## Summary for Vite React Apps
If you are deploying this React application:
1.  Run `npm run build` in VS Code.
2.  This creates a `dist` folder.
3.  Upload **only the contents** inside `dist` to `public_html`.
