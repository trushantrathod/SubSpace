const colors = {
    reset: "\x1b[0m",
    cyan: "\x1b[36m",
    green: "\x1b[32m",
    yellow: "\x1b[33m",
    red: "\x1b[31m"
};

export const logger = {
    info: (msg) => console.log(`${colors.cyan}[INFO]${colors.reset} ${msg}`),
    success: (msg) => console.log(`${colors.green}[SUCCESS]${colors.reset} ${msg}`),
    warn: (msg) => console.log(`${colors.yellow}[WARN]${colors.reset} ${msg}`),
    error: (msg) => console.error(`${colors.red}[ERROR]${colors.reset} ${msg}`),
    
    stage: (stageName) => {
        console.log(`\n${colors.cyan}==========================================${colors.reset}`);
        console.log(`${colors.cyan} >>> STAGE: ${stageName} <<< ${colors.reset}`);
        console.log(`${colors.cyan}==========================================${colors.reset}\n`);
    }
};