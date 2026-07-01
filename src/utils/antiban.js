const logger = require('./logger');
const config = require('./config');

let messageCount = 0;
let lastResetTime = Date.now();

const antiban = {
    async applyAntibanDelay() {
        if (!config.antiban.enabled) return;

        const now = Date.now();
        if (now - lastResetTime >= 60000) {
            messageCount = 0;
            lastResetTime = now;
        }

        if (messageCount >= config.maxMessagesPerMinute) {
            const delay = 60000 - (now - lastResetTime);
            logger.warn(`⚠️ Rate limited. Waiting ${Math.ceil(delay / 1000)}s`);
            await this.delay(delay);
            messageCount = 0;
            lastResetTime = Date.now();
        }

        messageCount++;
        await this.delay(config.antibanThrottle);
    },

    async delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
};

async function initAntibanFeatures(client) {
    logger.success('✅ Anti-ban features active');
    logger.info(`Throttle: ${config.antibanThrottle}ms`);
    logger.info(`Rate: ${config.maxMessagesPerMinute} msg/min`);
}

module.exports = {
    ...antiban,
    initAntibanFeatures,
    applyAntibanDelay: () => antiban.applyAntibanDelay(),
};
