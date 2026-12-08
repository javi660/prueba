const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    magenta: '\x1b[35m',
    cyan: '\x1b[36m',
    white: '\x1b[37m',
};

const logger = {
    info: (msg) => console.log(`${colors.cyan}[INFO]${colors.reset} ${msg}`),
    success: (msg) => console.log(`${colors.green}[SUCCESS]${colors.reset} ${msg}`),
    warn: (msg) => console.log(`${colors.yellow}[WARN]${colors.reset} ${msg}`),
    error: (msg) => console.log(`${colors.red}[ERROR]${colors.reset} ${msg}`),
    token: (msg) => console.log(`${colors.magenta}[TOKEN]${colors.reset} ${colors.bright}${msg}${colors.reset}`),
    user: (msg) => console.log(`${colors.blue}[USER]${colors.reset} ${msg}`),
    // AÑADIR EL MÉTODO DEBUG
    debug: (msg) => console.log(`${colors.white}[DEBUG]${colors.reset} ${msg}`),
    banner: (msg) => {
        console.log(`\n${colors.cyan}${colors.bright}${'='.repeat(50)}`);
        console.log(msg);
        console.log(`${'='.repeat(50)}${colors.reset}\n`);
    }
};

module.exports = { logger };