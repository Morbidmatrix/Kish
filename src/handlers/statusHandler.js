const logger = require('../utils/logger');
const config = require('../utils/config');

const statusHandler = {
    async viewStatuses(message, client) {
        try {
            const chats = await client.getChats();
            const statusChats = chats.filter(chat => chat.hasUnread).slice(0, 10);

            if (statusChats.length === 0) {
                await message.reply('📭 No statuses');
                return;
            }

            let list = '📊 *Statuses*\n\n';
            statusChats.forEach((chat, i) => {
                list += `${i + 1}. ${chat.name || 'Unknown'}\n`;
            });
            await message.reply(list);
            logger.info('Status list sent');
        } catch (error) {
            logger.error(`Status error: ${error.message}`);
            await message.reply('❌ Error');
        }
    }
};

module.exports = statusHandler;
