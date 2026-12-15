#!/bin/bash

set -e

DEPLOY_DIR="/var/www/nivaran"
LOG_FILE="/var/log/nivaran-deploy.log"

log() {
    echo "[$(date +'%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

log "Starting deployment..."
cd "$DEPLOY_DIR"

log "Pulling latest code from GitHub..."
git fetch origin main
git reset --hard origin/main

log "Installing backend dependencies..."
cd "$DEPLOY_DIR/server"
npm install

log "Building frontend..."
cd "$DEPLOY_DIR"
npm install
npm run build

log "Setting file permissions..."
chmod -R 755 "$DEPLOY_DIR/dist"
chown -R www-data:www-data "$DEPLOY_DIR/dist"
chown -R www-data:www-data "$DEPLOY_DIR/server"

log "Restarting backend service..."
pm2 restart nivaran-api

sleep 2

log "Performing health check..."
if curl -s http://localhost:3001 > /dev/null; then
    log "✓ Backend is running"
fi

if curl -s http://localhost/index.html > /dev/null; then
    log "✓ Frontend is accessible"
fi

log "Deployment completed successfully!"
