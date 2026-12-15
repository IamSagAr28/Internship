/**
 * GitHub Webhook Receiver for Nivaran
 * Listens for push events from GitHub and triggers deployment
 * 
 * Usage: npm install express body-parser crypto
 * NODE_ENV=production WEBHOOK_SECRET=your-secret node webhook-receiver.js
 */

const express = require('express');
const crypto = require('crypto');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 9000;
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || 'default-secret';
const DEPLOY_SCRIPT = '/usr/local/bin/deploy-nivaran.sh';
const LOG_FILE = '/var/log/nivaran-webhook.log';

// Middleware
app.use(express.json());

// Logging helper
function log(message) {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${message}\n`;
    console.log(logMessage);
    fs.appendFileSync(LOG_FILE, logMessage);
}

// Verify GitHub webhook signature
function verifyWebhookSignature(req) {
    const signature = req.headers['x-hub-signature-256'];
    if (!signature) {
        log('⚠ Warning: No signature provided');
        return false;
    }

    const hash = crypto
        .createHmac('sha256', WEBHOOK_SECRET)
        .update(JSON.stringify(req.body))
        .digest('hex');

    const expected = `sha256=${hash}`;
    return crypto.timingSafeEqual(signature, expected);
}

// Deploy endpoint
app.post('/webhook/github/deploy', (req, res) => {
    const eventType = req.headers['x-github-event'];
    
    try {
        // Verify signature
        if (!verifyWebhookSignature(req)) {
            log('❌ Webhook signature verification failed');
            return res.status(401).json({ error: 'Unauthorized' });
        }

        // Only trigger on push to main branch
        if (eventType !== 'push') {
            log(`⏭ Skipping event type: ${eventType}`);
            return res.status(200).json({ message: 'Event type not supported' });
        }

        const ref = req.body.ref;
        if (ref !== 'refs/heads/main') {
            log(`⏭ Skipping push to branch: ${ref}`);
            return res.status(200).json({ message: 'Not main branch' });
        }

        log(`✅ Valid webhook received for main branch`);
        log(`📝 Commits: ${req.body.commits?.length || 0}`);
        
        // Trigger deployment
        const deployment = spawn('bash', [DEPLOY_SCRIPT], {
            detached: true,
            stdio: 'ignore'
        });

        deployment.unref();
        
        log('🚀 Deployment triggered in background');
        res.status(202).json({ message: 'Deployment started' });

    } catch (error) {
        log(`❌ Error: ${error.message}`);
        res.status(500).json({ error: error.message });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
    log(`🌐 Webhook receiver listening on port ${PORT}`);
    log(`📋 Log file: ${LOG_FILE}`);
    if (WEBHOOK_SECRET === 'default-secret') {
        log('⚠ WARNING: Using default webhook secret, set WEBHOOK_SECRET environment variable');
    }
});
