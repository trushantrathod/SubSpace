import { logger } from '../utils/logger.js';

export const getLookalikeCompanies = async (seedDomain) => {
    logger.info(`Using Alternative Sourcing Service for seed domain: ${seedDomain}`);
    
    // Sandbox fallback adapter for demo purposes
    const sandboxData = {
        'openai.com': ['anthropic.com', 'cohere.com', 'huggingface.co'],
        'stripe.com': ['razorpay.com', 'adyen.com', 'paddle.com'],
        'default': ['vercel.com', 'netlify.com', 'heroku.com']
    };

    await new Promise(resolve => setTimeout(resolve, 1500));

    const normalizedDomain = seedDomain.trim().toLowerCase();
    const domains = sandboxData[normalizedDomain] || sandboxData['default'];

    logger.success(`Alternative Sourcing found ${domains.length} lookalike domains.`);
    return domains;
};