const logger = require('./utils/logger');
const config = require('./utils/config');
const messageHandler = require('./handlers/messageHandler');
const statusHandler = require('./handlers/statusHandler');
const aiHandler = require('./handlers/aiHandler');
const { applyAntibanDelay } = require('./utils/antiban');

const bot = {
    async handleMessage(message, client) {
        await applyAntibanDelay();
        
        if (message.isGroupMsg || message.from === 'status@broadcast') return;
        if (!message.body.startsWith(config.prefix)) return;

        const command = message.body.slice(config.prefix.length).trim();
        const args = command.split(' ');
        const cmd = args[0].toLowerCase();

        logger.info(`📨 Command: ${cmd}`);

        try {
            switch (cmd) {
                case 'help':
                    await messageHandler.showHelp(message);
                    break;
                case 'prefix':
                    await messageHandler.changePrefix(message, args);
                    break;
                case 'status':
                    await statusHandler.viewStatuses(message, client);
                    break;
                case 'alerts':
                    await messageHandler.toggleAlerts(message, args);
                    break;
                case 'ask':
                case 'ai':
                    if (config.aiEnabled) {
                        const query = command.replace(cmd, '').trim();
                        await aiHandler.chat(message, query);
                    } else {
                        await message.reply('🤖 AI is disabled. Use !aion');
                    }
                    break;
                case 'aion':
                    config.aiEnabled = true;
                    await message.reply('✅ AI enabled');
                    break;
                case 'aioff':
                    config.aiEnabled = false;
                    await message.reply('❌ AI disabled');
                    break;
                case 'settings':
                    await messageHandler.showSettings(message);
                    break;
                case 'restart':
                    await messageHandler.restart(message);
                    break;
                default:
                    await message.reply(`❓ Unknown command: ${cmd}\nType ${config.prefix}help`);
            }
        } catch (error) {
            logger.error(`Handler error: ${error.message}`);
            await message.reply(`❌ Error: ${error.message}`);
        }
    }
};

module.exports = bot;
