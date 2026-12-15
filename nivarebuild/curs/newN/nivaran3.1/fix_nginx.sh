#!/bin/bash
# Fix Nginx proxy port from 5000 to 3001

echo "Fixing Nginx configuration..."
sudo sed -i 's|proxy_pass http://localhost:5000|proxy_pass http://localhost:3001|g' /etc/nginx/sites-enabled/default

echo "Reloading Nginx..."
sudo nginx -s reload

echo "✓ Nginx configuration fixed and reloaded"
