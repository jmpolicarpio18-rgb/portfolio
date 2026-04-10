/**
 * Stability Monitor for AFC SME Website
 * Handles uncaught exceptions and unhandled rejections to prevent silent "Down" states.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const LOG_FILE = path.join(__dirname, 'data', 'crash-log.json');

function logCrash(error, type) {
    const errorDetail = {
        timestamp: new Date().toISOString(),
        type: type,
        message: error?.message || 'Unknown error',
        stack: error?.stack || 'No stack trace available'
    };
    
    console.error(`[STABILITY CRITICAL] ${type}:`, error);
    
    try {
        if (!fs.existsSync(path.dirname(LOG_FILE))) {
            fs.mkdirSync(path.dirname(LOG_FILE), { recursive: true });
        }
        
        let logs = [];
        if (fs.existsSync(LOG_FILE)) {
            const content = fs.readFileSync(LOG_FILE, 'utf8');
            logs = content ? JSON.parse(content) : [];
        }
        logs.push(errorDetail);
        if (logs.length > 50) logs.shift();
        fs.writeFileSync(LOG_FILE, JSON.stringify(logs, null, 2));
    } catch (e) {
        console.error("Failed to write to crash-log.json", e);
    }
}

process.on('uncaughtException', (err) => {
    logCrash(err, 'Uncaught Exception');
    setTimeout(() => process.exit(1), 1000);
});

process.on('unhandledRejection', (reason) => {
    logCrash(reason, 'Unhandled Rejection');
});