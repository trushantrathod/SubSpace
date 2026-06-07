import axios from 'axios';
import { config } from '../config/env.js';
import { withRetry } from '../utils/retry.js';
import { logger } from '../utils/logger.js';

const BREVO_API_URL = 'https://api.brevo.com/v3/smtp/email';

export const sendOutreachEmails = async (contacts) => {
    logger.info(`Preparing to send ${contacts.length} emails via Brevo...`);
    let successCount = 0;

    for (const contact of contacts) {
        const executeCall = async () => {
            const payload = {
                sender: {
                    name: config.sender.name,
                    email: config.sender.email
                },
                to: [
                    {
                        email: contact.email,
                        name: `${contact.firstName} ${contact.lastName}`.trim()
                    }
                ],
                subject: `Exploring synergies between our teams`,
                htmlContent: `
                    <p>Hi ${contact.firstName},</p>
                    <p>As the ${contact.role} at your company, I imagine streamlining automated workflows is a priority for you.</p>
                    <p>I noticed your work and thought there might be a mutual fit for our automation services. We help teams build end-to-end, zero-human-in-the-loop pipelines.</p>
                    <p>Would you be open to a brief chat next week to see if there's a fit?</p>
                    <br>
                    <p>Best regards,<br>${config.sender.name}</p>
                `
            };

            const response = await axios.post(BREVO_API_URL, payload, {
                headers: {
                    'api-key': config.keys.brevo,
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                }
            });
            return response.data;
        };

        try {
            await withRetry(executeCall);
            logger.success(` -> Email sent to ${contact.email}`);
            successCount++;
        } catch (error) {
            logger.error(`Failed to send email to ${contact.email}: ${error.response?.data?.message || error.message}`);
        }
    }

    logger.success(`Pipeline complete. ${successCount}/${contacts.length} emails successfully sent.`);
};