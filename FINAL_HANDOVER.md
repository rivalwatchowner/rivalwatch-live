# RivalWatch - Final Handover

RivalWatch is a SaaS web app that tracks competitor websites, summarizes changes using AI, and sends weekly email digests.

## Project Status
All core features are implemented:
- **Auth**: Supabase Auth (Email/Password).
- **Dashboard**: Add/remove competitors (limit 3 for free plan).
- **Scraper**: Playwright-based text extraction.
- **AI Summarizer**: Claude API (claude-sonnet-4-20250514) summarizes detected changes.
- **Email Digest**: Resend sends weekly summaries every Monday.
- **Automation**: Vercel Cron triggers scraping (7 AM UTC) and emails (8 AM UTC) on Mondays.

## Deployment Guide

### 1. Supabase Setup
1. Create a new Supabase project.
2. Go to the **SQL Editor** and run the contents of `supabase_schema.sql`.
3. Go to **Project Settings > API** to get your `URL`, `anon` key, and `service_role` key.

### 2. External Services
- **Anthropic**: Get an API key from [anthropic.com](https://www.anthropic.com/).
- **Resend**: Get an API key from [resend.com](https://resend.com/) and verify your sending domain.

### 3. Environment Variables
Set the following environment variables in your deployment platform (e.g., Vercel):

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase Anon Key |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase Service Role Key (Keep secret) |
| `ANTHROPIC_API_KEY` | Your Claude API Key |
| `RESEND_API_KEY` | Your Resend API Key |
| `CRON_SECRET` | A long random string to secure your cron endpoints |

### 4. Vercel Deployment
1. Push the code to a GitHub repository.
2. Connect the repository to Vercel.
3. Add the environment variables listed above.
4. Vercel will automatically detect the `vercel.json` and schedule the cron jobs.

### 5. Manual Testing
- **Scraper**: You can run `npx tsx test-scraper.ts` locally to test text extraction.
- **Summarizer**: You can run `npx tsx test-summarizer.ts` locally to test Claude integration.
- **Cron**: You can manually trigger the cron jobs by sending a GET request to `/api/cron/scrape` and `/api/cron/email-digest` with the header `Authorization: Bearer <CRON_SECRET>`.

## File Structure
- `src/utils/scraper.ts`: Core scraping logic.
- `src/utils/summarizer.ts`: AI summarization using Claude.
- `src/utils/email.ts`: Email delivery via Resend.
- `src/app/api/cron/`: Cron job endpoints.
- `src/app/dashboard/`: Main dashboard UI and logic.
- `supabase_schema.sql`: Database schema and RLS policies.
- `vercel.json`: Cron job schedule.

## Future Improvements
- Add support for screenshot snapshots.
- Implement paid plans with higher competitor limits.
- Allow users to customize the digest schedule.
