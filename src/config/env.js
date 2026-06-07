import dotenv from 'dotenv';

dotenv.config();

const requiredEnvVars = [
    'PROSPEO_API_KEY',
    'BREVO_API_KEY',
    'SENDER_EMAIL',
    'SENDER_NAME'
];

export const validateEnv = () => {
    const missing = requiredEnvVars.filter(envVar => !process.env[envVar]);
    if (missing.length > 0) {
        throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
    }
};

export const config = {
    keys: {
        prospeo: process.env.PROSPEO_API_KEY,
        brevo: process.env.BREVO_API_KEY
    },
    sender: {
        email: process.env.SENDER_EMAIL,
        name: process.env.SENDER_NAME
    }
};