const { Client, LocalAuth, Events } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');
const readline = require('readline');

const logger = require('./utils/logger');
const config = require('./utils/config');
const bot = require('./bot');
const { initAntibanFeatures } = require('./utils/antiban');

const client = new Client({
    authStrategy: new LocalAuth({ clientId: config.sessionName }),
    puppeteer: { headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] }
});

let isReady = false;

client.on(Events.QR_RECEIVED, (qr) => {
    logger.info(chalk.cyan('📱 QR Code received. Scan with WhatsApp:'));
    qrcode.generate(qr, { small: true });
});

client.on(Events.AUTHENTICATED, () => {
    logger.success(chalk.green('✅ Authentication successful!'));
});

client.on(Events.READY, async () => {
    isReady = true;
    logger.success(chalk.green('🤖 Kish bot is ready!'));
    await initAntibanFeatures(client);
    logger.info(chalk.yellow(`⚙️ Prefix: ${config.prefix}`));
});

client.on(Events.MESSAGE_RECEIVED, async (message) => {
    if (!isReady) return;
    try { await bot.handleMessage(message, client); } catch (error) {
        logger.error(`Error: ${error.message}`);
    }
});

client.on(Events.DISCONNECTED, (reason) => {
    logger.warn(chalk.yellow(`⚠️ Disconnected: ${reason}`));
    isReady = false;
});

async function start() {
    try {
        logger.info(chalk.cyan('🚀 Starting Kish...'));
        await client.initialize();
    } catch (error) {
        logger.error(`Failed: ${error.message}`);
        process.exit(1);
    }
}

process.on('SIGINT', async () => {
    logger.warn(chalk.yellow('\n⏹️ Shutting down...'));
    await client.destroy();
    process.exit(0);
});

start();
module.exports = client;
