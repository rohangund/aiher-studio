# AIHer Studio (EmpowerHER AI Studio)

Multilingual (**मराठी / हिंदी / English**) AI Business & Empowerment Co-Pilot for Women Entrepreneurs across all strata — built with **Next.js**, **Supabase**, and **Vercel** on a ₹0 / minimal-cost architecture.

## Features
- **My Business:** Editable business profile & digital card.
- **Voice & AI Tools:** Marathi/Hindi voice-to-text, AI tool guide (Bhashini, Gemini, ChatGPT, Canva, Excel, Power BI), and 1-click copyable prompt bank.
- **Buy & Sell Marketplace:** Post products/services and calculate unit cost (Material + Labor + Margin).
- **Excel & Tally Hisob:** Daily income/expense ledger with 1-click `.xlsx` (Excel) and Tally CSV export.
- **Content & Social Studio:** AI bilingual ad generator + free Canva templates + social media links.
- **WhatsApp Advertising:** Zero-cost `wa.me` offer & catalog broadcaster.
- **Schemes & Community:** DAY-NRLM, MAVIM, PM Mudra, GeM links, Microsoft & LinkedIn Certificate info, and Google Form registration.

## Setup & Deployment (Supabase + Vercel)

1. **Supabase Setup:**
   - Create a project on [Supabase](https://supabase.com) (Mumbai `ap-south-1` recommended).
   - Open **SQL Editor** and run `supabase/schema.sql`.
   - Copy your Project URL and Anon Key from **Project Settings -> API**.

2. **Environment Variables:**
   - Copy `.env.example` to `.env.local` and fill in:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `GEMINI_API_KEY` (optional, from Google AI Studio free tier)

3. **Run Locally:**
   ```bash
   npm install
   npm run dev
   ```

4. **Deploy to Vercel:**
   - Push this repository to GitHub.
   - Import the repo in [Vercel](https://vercel.com), add the 3 environment variables, and click **Deploy**.
