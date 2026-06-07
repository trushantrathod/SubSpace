import { logger } from './logger.js';

export const withRetry = async (fn, retries = 3, delay = 1000) => {
    try {
        return await fn();
    } catch (error) {
        if (retries === 0) throw error;
        
        const isRateLimit = error.response && error.response.status === 429;
        const waitTime = isRateLimit ? delay * 2 : delay;
        
        logger.warn(`API call failed (${error.message}). Retrying in ${waitTime}ms... (${retries} attempts left)`);
        
        await new Promise(res => setTimeout(res, waitTime));
        return withRetry(fn, retries - 1, waitTime * 2);
    }
};