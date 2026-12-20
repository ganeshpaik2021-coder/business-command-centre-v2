# BusinessOS — Business Command Centre

Responsive front-end prototype for the integrated Business Intelligence & Management Control Dashboard described in the supplied master prompt.

## Deploy (Netlify / Vercel / static hosting)

- Build command: `npm run build`
- Output / publish directory: `dist`
- Node.js: 20 or newer

## Run locally

1. Install Node.js 20+.
2. Extract this ZIP and open a terminal in the project folder (the folder containing `package.json`).
3. Run `npm install`.
4. Run `npm run dev` and open the local URL printed by Vite.
5. To test a production build, run `npm run build` and then `npm run preview`.

## Included modules

- Owner / CEO overview with KPI cards, revenue/profit trend, department scorecard and management alerts.
- Sales, Operations, Marketing, Finance, People, Efficiency, Branches, Budgets & Goals, Reports and AI Analyst sections.
- Responsive navigation, period selector, CSV export of displayed KPI cards and demo AI question interaction.
- Fictional sample data, clearly identified in the UI.

## Important: prototype, not a live MIS

The supplied master prompt is a discovery questionnaire and product specification, not a completed business profile. This implementation therefore uses fictional demonstration values and a front-end-only data model. It does **not** connect to Tally, Zoho, ERP, CRM, payroll, Google Sheets, email, WhatsApp, or a production database. The refresh action is illustrative, and the AI Analyst is a demo interaction—not a connected AI model.

Before production use, confirm the business profile, KPI definitions, source systems, user roles, branch structure, fiscal year, accounting rules and refresh requirements. A production release will need a backend/database, authentication and role-based permissions, validated data integrations, server-side KPI calculations, audit logs, secure AI access, reporting jobs, tests, backups and monitoring.

## Suggested production architecture

- Front end: React + TypeScript / Next.js (this starter is vanilla JavaScript + Vite for straightforward deployment).
- Database: managed PostgreSQL / Supabase.
- Integrations: API/connector layer per source system, with CSV/XLSX import fallback.
- Security: least-privilege role-based access, tenant isolation, MFA, encrypted secrets and audit trail.
