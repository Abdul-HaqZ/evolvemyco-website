# EvolveMyCo Website

Flagship company site: customers, clients, consultation. Next.js 15 / React 19 / TypeScript / Tailwind.
Languages: English (`/en`) + Urdu (`/ur`, RTL) — whole site, including forms.
Design research & meaning: `RESEARCH-AND-DESIGN-MEANING.md`. Logo concepts: `public/logo-concepts.svg`, primary logo = Abdul's arch-wave mark (`public/brand/`, traced vector + original crops).

## Run
npm install && npm run dev   # http://localhost:3000 -> /en
npm test                     # validation tests (5)
npm run build && npm run start

## Consultation form (two paths)
Step 1 chooses: (A) online business from scratch, or (B) existing shop/mill/business.
Steps 2-4: business type, location, customers; has website, current tools, goals, optional budget;
name, WhatsApp number, optional message, optional separate market-research consent.
Big tap targets, progress bar, simple English/Urdu — designed to fill with a shop owner on-site.

## API & storage seam
POST /api/consultation — validation/sanitisation (`lib/validation.mjs`, shared with tests),
rate limit 5/10min/IP, honeypot + time-trap. Dev storage: appends JSONL to `data/consultations.jsonl`
(override dir with CONSULTATION_DATA_DIR). Production TODO before launch: replace `appendRecord`
in `app/api/consultation/route.ts` with DB insert + email notification to
**evolvemyco@gmail.com** (destination via `CONSULTATION_NOTIFY_EMAIL` env var, default set in code;
mail provider key via `MAIL_PROVIDER_API_KEY` env only — no credentials in code);
admin view = authenticated page reading the same store. Do not deploy publicly with local JSON only.

## Needs from Abdul before launch
Domain choice, confirm budget ranges, native Urdu proofread, production storage + mail provider choice.
Confirmed 2026-12-30: WhatsApp Business +92 325 5349018 (wa.me/923255349018, displayed header/contact/footer);
form notifications to evolvemyco@gmail.com.
