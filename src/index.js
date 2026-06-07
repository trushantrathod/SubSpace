import { Command } from 'commander';
import { validateEnv } from './config/env.js';
import { logger } from './utils/logger.js';
import { deduplicateByKey } from './utils/deduplicate.js';
import { askConfirmation } from './utils/confirmation.js';

import { getLookalikeCompanies } from './services/sourcingService.js';
import { getDecisionMakersWithEmails } from './services/prospeoService.js';
import { sendOutreachEmails } from './services/brevoService.js';

const program = new Command();

program
  .name('outreach-pipeline')
  .description('Automated cold-outreach pipeline: Sourcing -> Prospeo (Profiles & Emails) -> Brevo')
  .argument('<domain>', 'Seed company domain (e.g., openai.com)')
  .action(async (seedDomain) => {
    try {
        logger.info('Validating environment configurations...');
        validateEnv();

        // Stage 1
        logger.stage('1. SOURCING - LOOKALIKE COMPANIES');
        let lookalikeDomains = await getLookalikeCompanies(seedDomain);
        lookalikeDomains = Array.from(new Set(lookalikeDomains));
        
        if (lookalikeDomains.length === 0) {
            logger.error('Pipeline stopped: No domains found.');
            process.exit(1);
        }

        // Stage 2
        logger.stage('2. PROSPEO - DECISION MAKERS & EMAILS');
        let verifiedContacts = await getDecisionMakersWithEmails(lookalikeDomains);
        
        verifiedContacts = deduplicateByKey(verifiedContacts, 'email');

        if (verifiedContacts.length === 0) {
            logger.error('Pipeline stopped: No verified emails could be resolved.');
            process.exit(1);
        }

        // Stage 3
        logger.stage('3. REVIEW & CONFIRMATION');
        console.table(verifiedContacts.map(c => ({
            Name: `${c.firstName} ${c.lastName}`,
            Role: c.role,
            Company: c.domain,
            Email: c.email
        })));

        const shouldSend = await askConfirmation(`\nReady to send ${verifiedContacts.length} emails via Brevo? (Y/N): `);

        // Stage 4
        if (shouldSend) {
            logger.stage('4. BREVO - OUTREACH DELIVERY');
            await sendOutreachEmails(verifiedContacts);
        } else {
            logger.warn('Pipeline completed successfully, but emails were skipped by user.');
        }

    } catch (error) {
        logger.error(`Pipeline crashed unexpectedly: ${error.message}`);
        process.exit(1);
    }
  });

program.parse();