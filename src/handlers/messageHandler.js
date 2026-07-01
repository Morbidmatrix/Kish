const logger = require('../utils/logger');
const config = require('../utils/config');
const fs = require('fs-extra');
const path = require('path');

const messageHandler = {
    async showHelp(message) {
        const help = `🤖 *KISH Bot Commands*

${config.prefix}help - Show commands
${config.prefix}prefix <new> - Change prefix
${config.prefix}status - View statuses
${config.prefix}alerts [on/off] - Toggle alerts
${config.prefix}ask <q> - Ask AI
${config.prefix}aion/aioff - Toggle AI
${config.prefix}settings - View settings
${config.prefix}restart - Restart bot`;
        await message.reply(help);
    },

    async changePrefix(message, args) {
        if (args.length < 2) {
            await message.reply(`Usage: ${config.prefix}prefix <new>`);
            return;
        }
        const newPrefix = args[1];
        config.prefix = newPrefix;
        await message.reply(`✅ Prefix: ${newPrefix}`);
    },

    async toggleAlerts(message, args) {
        const action = args[1]?.toLowerCase();
        if (action === 'on') {
            config.statusAlertsEnabled = true;
            await message.reply('✅ Alerts ON');
        } else if (action === 'off') {
            config.statusAlertsEnabled = false;
            await message.reply('❌ Alerts OFF');
        } else {
            const status = config.statusAlertsEnabled ? 'ON' : 'OFF';
            await message.reply(`📊 Alerts: ${status}`);
        }
    },

    async showSettings(message) {
        const settings = `⚙️ *Settings*

Prefix: ${config.prefix}
AI: ${config.aiEnabled ? '✅' : '❌'}
Alerts: ${config.statusAlertsEnabled ? '✅' : '❌'}
Throttle: ${config.antibanThrottle}ms
Rate: ${config.maxMessagesPerMinute}msg/min`;
        await message.reply(settings);
    },

    async restart(message) {
        await message.reply('🔄 Restarting...');
        setTimeout(() => process.exit(0), 3000);
    }
};

module.exports = messageHandler;
