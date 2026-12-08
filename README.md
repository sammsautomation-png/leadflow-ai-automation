# LeadFlow AI

AI-powered lead capture, qualification, and follow-up automation for HVAC and plumbing businesses.

## Overview

LeadFlow AI is designed to help home-service businesses capture customer inquiries, organize lead information, and build consistent follow-up workflows. The project currently uses Google Apps Script and Google Sheets for its API/CRM foundation, with Make.com planned for workflow automation.

## Project structure

```text
leadflow-ai-automation/
├── README.md
├── netlify.toml
├── website/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── thank-you.html
└── docs/
    ├── day-02-api.md
    └── day-03-automation.md
```

## Website

The static marketing website is in `website/`. Netlify publishes this directory directly; no build step or package installation is required.

### Deploy with Netlify

Use these settings for the `main` production branch:

| Setting | Value |
|---|---|
| Production branch | `main` |
| Base directory | Leave blank |
| Build command | Leave blank |
| Publish directory | `website` |
| Functions directory | Leave blank / default |

The root `netlify.toml` also declares `website` as the publish directory.

**Deploy steps**
1. In Netlify, choose **Add new site → Import an existing project**.
2. Connect GitHub and select `sammsautomation-png/leadflow-ai-automation`.
3. Set the production branch to `main`.
4. Confirm the settings in the table above, then deploy.

## Lead inquiry form

The website includes a Netlify Forms form named `lead-inquiry`. After the first successful deploy, check **Netlify → Forms** and confirm form detection is enabled. Submit a test inquiry to verify that submissions appear in the site dashboard. The form currently collects inquiries in Netlify; it is not yet connected to the Google Sheets/API workflow.

## Project technology

- Make.com — workflow automation
- Google Apps Script — custom REST API
- Google Sheets — lead database / CRM
- Webhooks and REST APIs — integrations
- OpenAI API — AI-assisted lead qualification (planned)
- Netlify — static website hosting and form collection

## Development milestones

- **Day 1:** Project setup and architecture.
- **Day 2:** Custom REST API development and testing. See [Day 2 API notes](docs/day-02-api.md).
- **Day 3:** Make.com integration work in progress. See [Day 3 automation notes](docs/day-03-automation.md).

## Current scope and limitations

The deployed website is a static front end. The Apps Script backend and Make.com workflow remain separate integrations and must be configured and tested with their actual deployment URLs and credentials. Do not place API keys or other secrets in the website source code or commit them to this repository.

## Project goal

Help HVAC and plumbing businesses respond faster, reduce missed opportunities, and convert more inquiries through organized lead management and automation.
