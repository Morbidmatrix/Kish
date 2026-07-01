const chalk = require('chalk');
const fs = require('fs-extra');
const path = require('path');

const logsDir = path.join(__dirname, '../../logs');
fs.ensureDirSync(logsDir);

const getTimestamp = () => new Date().toISOString();

const logger = {
    info: (msg) => {
        const log = `[${getTimestamp()}] INFO: ${msg}`;
        console.log(chalk.blue(log));
        fs.appendFileSync(path.join(logsDir, 'bot.log'), log + '\n');
    },
    success: (msg) => {
        const log = `[${getTimestamp()}] SUCCESS: ${msg}`;
        console.log(chalk.green(log));
        fs.appendFileSync(path.join(logsDir, 'bot.log'), log + '\n');
    },
    warn: (msg) => {
        const log = `[${getTimestamp()}] WARN: ${msg}`;
        console.log(chalk.yellow(log));
        fs.appendFileSync(path.join(logsDir, 'bot.log'), log + '\n');
    },
    error: (msg) => {
        const log = `[${getTimestamp()}] ERROR: ${msg}`;
        console.log(chalk.red(log));
        fs.appendFileSync(path.join(logsDir, 'bot.log'), log + '\n');
    }
};

module.exports = logger;
