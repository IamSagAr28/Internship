#!/bin/bash

# GitHub Webhook Receiver for Nivaran
# This listens for push events from GitHub and triggers deployment

PORT=9000
WEBHOOK_SECRET="your-webhook-secret-here"  # Replace with your GitHub webhook secret
DEPLOY_SCRIPT="/usr/local/bin/deploy-nivaran.sh"

# Start a simple webhook receiver
while true; do
    exec 3<>/dev/tcp/0.0.0.0/$PORT
    
    # Read HTTP request
    read -t 5 -u 3 request_line
    read -t 5 -u 3 headers
    
    # Simple validation - in production, verify X-Hub-Signature
    if [[ $request_line == *"POST"* ]]; then
        echo "GitHub webhook received, triggering deployment..."
        
        # Run deployment in background
        nohup "$DEPLOY_SCRIPT" >> /var/log/nivaran-deploy.log 2>&1 &
        
        # Send response
        echo -e "HTTP/1.1 200 OK\r\nContent-Length: 7\r\n\r\nSuccess" >&3
    else
        echo -e "HTTP/1.1 404 Not Found\r\n\r\n" >&3
    fi
    
    exec 3>&-
done
