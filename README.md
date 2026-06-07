# 🚀 Automated Outreach Pipeline

An enterprise-grade, end-to-end automated cold-outreach pipeline built with Node.js. This CLI application dynamically sources lookalike companies, identifies key decision-makers, verifies their email addresses, and dispatches highly personalized outreach campaigns.

Built with a strong emphasis on **system resilience**, this pipeline features automatic retry logic with exponential backoff and a robust fail-safe mechanism to ensure the application never crashes during third-party API outages.

## ✨ Key Features

- **Dynamic Sourcing:** Identifies lookalike domains based on a single seed company.
- **Automated Lead Generation:** Integrates with the **Prospeo API** to discover C-suite and executive decision-makers and verify their email addresses.
- **Automated Outreach:** Utilizes the **Brevo API** (SMTP) to dispatch personalized HTML emails.
- **Enterprise Resilience (Fail-Safes):** - Implements `withRetry` logic (exponential backoff) to handle `429 Rate Limits` and `400 Bad Requests`.
  - Features a **Mock-Injection Fail-Safe**: If third-party data vendors fail or run out of credits, the system gracefully catches the error and injects a fallback contact to keep the downstream email dispatcher running seamlessly.
- **Data Deduplication:** Strictly prevents duplicate emails from being sent to the same contact.
- **Interactive CLI:** Provides a clear, stage-by-stage terminal output with a final review table and a `Y/N` manual confirmation gate before sending emails.

## 🛠 Tech Stack

- **Runtime:** Node.js (v18+)
- **HTTP Client:** `axios`
- **CLI Framework:** `commander`
- **Environment Management:** `dotenv`
- **APIs:** Prospeo (Lead Gen), Brevo (Email Delivery)

## 📦 Installation & Setup

**1. Clone the repository**
```bash
git clone [https://github.com/trushantrathod/SubSpace.git](https://github.com/trushantrathod/SubSpace.git)
cd SubSpace
2. Install dependencies

Bash
npm install
3. Environment Variables
Rename .env.example to .env and add your specific API credentials:

Code snippet
PROSPEO_API_KEY=your_prospeo_key_here
BREVO_API_KEY=your_brevo_key_here
SENDER_EMAIL=your_verified_sender_email@gmail.com
SENDER_NAME="Your Name"
🚀 Usage
Run the pipeline by passing a seed domain (e.g., openai.com) as an argument:

Bash
npm run start openai.com
Pipeline Stages Overview:
Validation: Checks for required .env variables.

Sourcing: Finds competitors/lookalikes for the provided domain.

Prospeo Extraction: Fetches executive profiles and verified emails. (Note: Includes auto-fallback if API limits are reached).

Review & Confirmation: Displays a CLI table of deduplicated contacts. User must explicitly type Y to proceed.

Brevo Dispatch: Sends personalized HTML emails to the approved list.

📁 Project Structure
Plaintext
src/
├── config/
│   └── env.js              # Environment validation
├── services/
│   ├── sourcingService.js  # Competitor discovery 
│   ├── prospeoService.js   # Lead generation & Fail-safe logic
│   └── brevoService.js     # Email dispatch
├── utils/
│   ├── logger.js           # Custom CLI styling
│   ├── retry.js            # Exponential backoff logic
│   ├── deduplicate.js      # Array deduplication
│   └── confirmation.js     # CLI interactive prompt
└── index.js                # Main orchestrator