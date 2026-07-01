const fs = require('fs-extra');
const path = require('path');

let config = {
    prefix: '!',
    aiEnabled: true,
    statusAlertsEnabled: true,
    viewOnceDecryption: true,
    antibanThrottle: 2000,
    sessionName: 'kish_session',
    maxMessagesPerMinute: 20,
    logLevel: 'info',
    features: {
        statusViewer: true,
        statusAlerts: true,
        aiChat: true
    },
    antiban: {
        enabled: true,
        throttleMs: 2000,
        randomizeDelay: true,
        rateLimitPerContact: 10
    }
};

const configPath = path.join(__dirname, '../../config.json');
if (fs.existsSync(configPath)) {
    const saved = fs.readJsonSync(configPath);
    config = { ...config, ...saved };
}

module.exports = config;
