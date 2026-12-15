# Simple Git-Based Continuous Deployment Setup

## Quick Alternative: Poll-Based Deployment (No Webhook Server)

If you want a simpler setup without running a Node.js webhook receiver, you can use **cron to poll GitHub** for changes.

### Option 1: Simple Cron-Based Deployment (Easiest)

#### Step 1: SSH into your VPS
```bash
ssh root@198.38.84.179
```

#### Step 2: Edit crontab
```bash
crontab -e
```

#### Step 3: Add a deployment check every 5 minutes
```cron
*/5 * * * * cd /var/www/nivaran && git fetch origin main && if ! git diff --quiet HEAD origin/main; then /usr/local/bin/deploy-nivaran.sh; fi
```

This cron job:
- Runs every 5 minutes
- Fetches latest from GitHub without modifying local code
- Checks if there are differences between local and remote
- Only triggers deployment if changes exist

**Log file**: Check `/var/log/nivaran-deploy.log` for deployment history

---

### Option 2: GitHub Actions (Recommended for Future)

Use GitHub Actions to deploy directly from GitHub. Add this file to your repository:

**File**: `.github/workflows/deploy.yml`

```yaml
name: Deploy to VPS

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to VPS
        uses: appleboy/ssh-action@v0.1.10
        with:
          host: ${{ secrets.VPS_HOST }}
          username: ${{ secrets.VPS_USER }}
          key: ${{ secrets.VPS_SSH_KEY }}
          script: |
            cd /var/www/nivaran
            /usr/local/bin/deploy-nivaran.sh

```

Then add GitHub secrets:
- `VPS_HOST`: 198.38.84.179
- `VPS_USER`: root
- `VPS_SSH_KEY`: (your SSH private key)

---

## Current Status Summary

### ✅ Completed
1. Deployment script created and tested: `/usr/local/bin/deploy-nivaran.sh`
2. Script successfully:
   - Pulls latest code from GitHub
   - Installs dependencies
   - Builds frontend
   - Restarts backend
   - Passes health checks

### 📝 Available Files
- `deploy-nivaran.sh` - Main deployment script (already on VPS)
- `webhook-receiver.js` - Node.js webhook receiver (optional)
- `nivaran-webhook.service` - Systemd service (optional)

### 🚀 Recommended Quick Setup
Use the **cron-based approach** - it's the simplest:

```bash
# 1. SSH to VPS
ssh root@198.38.84.179

# 2. Edit crontab
crontab -e

# 3. Add this line (deploy every 5 minutes if changes exist)
*/5 * * * * cd /var/www/nivaran && git fetch origin main && if ! git diff --quiet HEAD origin/main; then /usr/local/bin/deploy-nivaran.sh; fi

# 4. Save and exit (Ctrl+X, then Y, then Enter in nano)

# 5. Verify crontab is set
crontab -l
```

That's it! Your deployment is now automated.

### Testing the Setup

Make a change to your code and push:
```bash
git add .
git commit -m "Test automated deployment"
git push origin main
```

Then within 5 minutes (next cron execution), your site will update automatically. Check the logs:
```bash
ssh root@198.38.84.179 tail -f /var/log/nivaran-deploy.log
```

---

## Comparison: Which Method?

| Method | Setup Time | Complexity | Real-time | Security | Best For |
|--------|-----------|-----------|----------|----------|----------|
| Cron Polling | 2 min | ⭐ | Every 5 min | ⭐⭐⭐ | Simple & reliable |
| Webhook Receiver | 15 min | ⭐⭐⭐ | Instant | ⭐⭐ | Real-time deployment |
| GitHub Actions | 10 min | ⭐⭐ | Instant | ⭐⭐⭐⭐ | Modern & scalable |

---

## Essential Git Commands for Your Team

```bash
# Pull latest changes
git pull origin main

# View recent commits
git log --oneline -10

# Check current status
git status

# Push your changes
git add .
git commit -m "Your message"
git push origin main
```

After push, your site auto-updates within 5 minutes (or instantly with webhook)!
