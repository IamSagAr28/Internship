# GitHub Automated Deployment Setup Guide

## Current Status
✅ **Deployment script created and tested** - `/usr/local/bin/deploy-nivaran.sh`
✅ **Test run successful** - Script pulled latest code, built frontend, and restarted backend
✅ **Git repository configured** - VPS repo is connected to GitHub

## Files Created

### 1. Deployment Script
- **Path on VPS**: `/usr/local/bin/deploy-nivaran.sh`
- **What it does**:
  - Pulls latest code from GitHub (main branch)
  - Installs dependencies for both backend and frontend
  - Builds the Vite frontend
  - Sets proper file permissions
  - Restarts the PM2 backend service
  - Performs health checks
  - Logs all operations

### 2. Webhook Receiver (Node.js)
- **File**: `webhook-receiver.js` (needs to be copied to `/var/www/nivaran/`)
- **What it does**:
  - Listens for GitHub push events on port 9000
  - Verifies webhook signature for security
  - Triggers deployment script automatically
  - Logs all webhook events

### 3. Systemd Service File
- **File**: `nivaran-webhook.service` (needs to be copied to `/etc/systemd/system/`)
- **What it does**:
  - Keeps webhook receiver running in background
  - Auto-restarts if it crashes
  - Runs on system boot

## Quick Start - Manual Setup

### Step 1: Copy webhook receiver to VPS
```bash
scp webhook-receiver.js root@198.38.84.179:/var/www/nivaran/
scp nivaran-webhook.service root@198.38.84.179:/etc/systemd/system/
```

### Step 2: Set up webhook receiver dependencies
```bash
ssh root@198.38.84.179
cd /var/www/nivaran
npm install express body-parser
```

### Step 3: Generate a secure webhook secret
```bash
openssl rand -hex 32
# Save this - you'll need it for GitHub
```

### Step 4: Configure the systemd service
```bash
# Edit the service file to add your webhook secret
sudo nano /etc/systemd/system/nivaran-webhook.service
# Change: Environment="WEBHOOK_SECRET=your-webhook-secret-here"
# To: Environment="WEBHOOK_SECRET=<your-generated-secret>"
```

### Step 5: Enable and start the webhook receiver
```bash
sudo systemctl daemon-reload
sudo systemctl enable nivaran-webhook
sudo systemctl start nivaran-webhook
sudo systemctl status nivaran-webhook
```

### Step 6: Open firewall port
```bash
# Allow external traffic on port 9000
sudo ufw allow 9000/tcp
```

### Step 7: Configure GitHub Webhook
1. Go to your GitHub repository: https://github.com/IamSagAr28/nivaran3.0
2. Settings → Webhooks → Add webhook
3. **Payload URL**: `http://198.38.84.179:9000/webhook/github/deploy`
4. **Content type**: `application/json`
5. **Secret**: Paste the secret you generated in Step 3
6. **Events**: Push events
7. **Active**: ✓ Checked

### Step 8: Test the webhook
1. Make a small change to your repo (e.g., update README)
2. Push to main branch
3. Check webhook delivery status in GitHub:
   - Settings → Webhooks → nivaran-webhook → Recent Deliveries
4. Verify deployment happened on VPS:
   ```bash
   tail -f /var/log/nivaran-webhook.log
   tail -f /var/log/nivaran-deploy.log
   ```

## What Happens on Each Push

When you push code to GitHub main branch:

1. **GitHub sends webhook event** to `http://198.38.84.179:9000/webhook/github/deploy`
2. **Webhook receiver verifies** the GitHub signature
3. **Deployment script runs**:
   - Pulls latest code: `git reset --hard origin/main`
   - Installs dependencies: `npm install`
   - Builds frontend: `npm run build`
   - Restarts backend: `pm2 restart nivaran-api`
4. **Live site is updated** automatically

## Monitoring

### Check webhook receiver status
```bash
sudo systemctl status nivaran-webhook
sudo journalctl -u nivaran-webhook -f
```

### View deployment logs
```bash
tail -f /var/log/nivaran-deploy.log
tail -f /var/log/nivaran-webhook.log
```

### Manual deployment (if needed)
```bash
/usr/local/bin/deploy-nivaran.sh
```

## Troubleshooting

### Webhook not triggering?
- Check GitHub webhook delivery history
- Verify port 9000 is open: `sudo ufw status`
- Check webhook receiver is running: `sudo systemctl status nivaran-webhook`
- Check logs: `sudo journalctl -u nivaran-webhook -f`

### Deployment failing?
- Check deployment logs: `tail -f /var/log/nivaran-deploy.log`
- Run manual deployment to see errors: `/usr/local/bin/deploy-nivaran.sh`
- Verify PM2 is working: `pm2 list`
- Check backend logs: `pm2 logs nivaran-api`

### Security considerations
- Use a strong webhook secret (at least 32 characters)
- Only allow GitHub's IP addresses to access port 9000 (optional)
- Keep the deployment script secure (currently readable by all)
- Monitor logs for unauthorized access attempts

## Next Steps

1. Copy the webhook receiver and service file to the VPS
2. Install Node.js dependencies: `npm install express body-parser`
3. Generate a webhook secret
4. Update the systemd service with your secret
5. Enable and start the service
6. Configure GitHub webhook
7. Test with a push
