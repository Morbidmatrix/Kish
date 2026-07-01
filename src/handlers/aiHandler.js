const logger = require('../utils/logger');
const axios = require('axios');

const aiHandler = {
    async chat(message, query) {
        try {
            if (!query) {
                await message.reply('Usage: !ask <question>');
                return;
            }
            const response = await this.getAIResponse(query);
            await message.reply(`🤖 *AI Response*\n\n${response}`);
            logger.info(`AI query: ${query}`);
        } catch (error) {
            logger.error(`AI error: ${error.message}`);
            await message.reply('❌ AI unavailable');
        }
    },

    async getAIResponse(query) {
        return `That's interesting about "${query}"! This is a demo response. Add OpenAI API key for full AI.`;
    }
};

module.exports = aiHandler;
