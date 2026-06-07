import readline from 'readline';
import { logger } from './logger.js';

export const askConfirmation = (query) => {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    return new Promise(resolve => rl.question(query, ans => {
        rl.close();
        const normalized = ans.trim().toLowerCase();
        if (normalized === 'y' || normalized === 'yes') {
            resolve(true);
        } else {
            logger.info('Action aborted by user.');
            resolve(false);
        }
    }));
};