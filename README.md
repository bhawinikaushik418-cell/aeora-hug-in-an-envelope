# AEORA — Hug in an Envelope

> **Campaign tagline:** *Mind the Gift*  
> Standalone Christmas & New Year luxury digital gifting platform for **AEORA**.  
> Designed to run completely independently of the main `www.aeora.com` website and connect cleanly via **`gift.aeora.com`**.

---

## Key Features

- **Dual Luxury Themes:**
  - **Christmas Edition:** Deep burgundy/wine velvet, champagne gold foil, warm ivory stationery, gentle snowfall, delicate botanical holly/fir corner flourishes.
  - **New Year Edition:** Celestial midnight navy, champagne gold & brushed silver, twinkling stars, rising sparkles, Art Deco starburst stationery.
- **Signature 3D Envelope Opening Ceremony:**
  - Closed textured envelope featuring Aeora's embossed butterfly wax seal, gold inner border, edition stamp, `"For {receiver_name}"`, and `"Tap to open"`.
  - Smooth sequence: Wax seal cracks with golden sparkle burst → 3D top flap opens revealing foil liner → Personalised letter slides up → Full card unfolds.
- **Create Gift Studio (`/`):**
  - Occasion picker (`Christmas` / `New Year`), recipient name, relationship selector (`Friend`, `Partner`, `Parent`, `Sibling`, `Someone special`) with auto-populated editable suggested messages, character counter, genuinely optional `From (optional)` field, live card & envelope preview, `"Seal it 🦋"` modal → `"Send the hug"`.
- **Unique Private Links (`/g/:id`):**
  - Cryptographically secure 12-char opaque gift IDs (no names, messages, or emails in URLs).
  - Backend-generated unique gift codes (`AEORA-XXXX-XXXX`).
- **Scratch-to-Reveal Gift:**
  - Realistic brushed champagne-gold HTML5 canvas foil (touch & mouse).
  - Accessible `"Reveal without scratching"` button.
  - Atomic claim protection (prevents duplicate redemptions & handles expired/already-claimed states).
  - Privacy-first `"Save for later"` (stored strictly on the recipient's device).
- **Working Sharing Suite (`/share/:id` & recipient keepsake drawer):**
  - **Email:** Real delivery via **Resend API** or **Nodemailer SMTP** (returns honest `503` if credentials are not configured — never pretends to send).
  - **WhatsApp:** Editable pre-filled message opening `wa.me`.
  - **Instagram Story (9:16):** High-resolution 1080×1920 festive PNG generator with preview, download, native Web Share API, and Link Sticker guide.
  - **Copy Link** & **Download Greeting Card PNG** (1400×1750).

---

## Privacy Architecture

Built strictly around the Aeora gifting privacy rules:

1. **Sender Blindness:** The sender can **never** know whether or when a gift was opened, revealed, claimed, or used. `POST /api/gifts` and `GET /api/gifts/:id/share-meta` never expose `giftCode`, `status`, `revealedAt`, or `claimedAt`.
2. **No Stored Recipient Email:** One-time gift emails sent through `POST /api/gifts/:id/send-email` are dispatched immediately and **never** written to the database or logs.
3. **Opaque Public URLs:** URLs contain only a random opaque ID (`gift.aeora.com/g/k9Tx4mP2vW8q`).
4. **Crisis Support Placement:** Tele-MANAS crisis support remains inside the main Aeora application, not on the gift card.

---

## Replaceable Brand Logo Assets

All logo references are centralized in **`frontend/src/config/brand.js`**.  
Clean, background-removed transparent PNGs live in `frontend/public/assets/`:

- `aeora-logo-full.png` — full logo (for light ivory stationery)
- `aeora-logo-full-light.png` — luminous champagne-ivory wordmark (for dark burgundy/navy)
- `aeora-emblem.png` — circular gold ring + butterfly
- `aeora-butterfly.png` — butterfly only
- `aeora-butterfly-gold.png` — embossed champagne-gold butterfly (wax seal & stamp)

---

## Project Structure

```text
aeora-hug-in-an-envelope/
├── backend/
│   ├── src/
│   │   ├── config.js          # Env config, CORS, expiry, email provider detection
│   │   ├── db.js              # Dual adapter: Supabase (prod) or built-in node:sqlite (zero-setup local)
│   │   ├── routes/gifts.js    # API endpoints (create, fetch, reveal, claim, send-email)
│   │   ├── utils/codes.js     # Crypto-secure ID & code generators + validation
│   │   ├── utils/email.js     # Resend + Nodemailer SMTP HTML email delivery
│   │   ├── middleware/rateLimit.js
│   │   └── server.js          # Express server (also serves built frontend/dist in single-service mode)
│   ├── supabase/schema.sql    # Production PostgreSQL schema with strict RLS
│   └── .env.example
├── frontend/
│   ├── public/assets/         # Transparent Aeora logo assets
│   ├── src/config/brand.js    # Centralized brand assets & exact copy
│   ├── src/components/        # EnvelopeExperience, GreetingCard, ScratchCard, SharePanel, AmbientEffects, FestiveDecor, Navbar
│   ├── src/lib/               # API client, canvas PNG generators, local saved gifts store
│   ├── src/pages/             # CreateGiftPage, ShareGiftPage, GiftViewPage, SavedGiftsPage, NotFoundPage
│   ├── src/styles/index.css   # Luxury stationery CSS design system
│   └── vercel.json            # SPA routing for Vercel deployment
├── render.yaml                # Single-service Render deployment blueprint
└── README.md
```

---

## Local Development

### 1. Start the Backend API
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Runs at `http://localhost:5050` using built-in `node:sqlite` automatically (`backend/data/aeora_gifts.db`) — zero database setup required locally.

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs at `http://localhost:5173` (automatically proxies `/api/*` to `http://localhost:5050`).

---

## Production Deployment (`gift.aeora.com`)

The app works immediately on any temporary deployment URL (e.g. `https://aeora-hug.onrender.com` or `https://aeora-hug.vercel.app`) before the custom domain is connected.

### Option A: Single-Service Deployment (Render — Recommended)
1. Push `aeora-hug-in-an-envelope/` as its own repository.
2. Create a **Blueprint** or **Web Service** on Render pointing to `render.yaml`.
3. Render builds the React frontend (`frontend/dist`) and serves both the SPA and `/api/*` from the Express server.
4. Set `PUBLIC_APP_URL` and `ALLOWED_ORIGINS` to your temporary Render URL first, then update to `https://gift.aeora.com` once DNS is live.

### Option B: Split Deployment (Vercel Frontend + Render/Railway Backend)
- **Frontend (Vercel):** Set root directory to `frontend/`, build command `npm run build`, output `dist`. Add env var:
  - `VITE_API_URL=https://your-backend-url.onrender.com`
  - `VITE_MAIN_SITE_URL=https://www.aeora.com`
- **Backend (Render/Railway):** Set root directory to `backend/`, start command `npm start`. Set `PUBLIC_APP_URL` and `ALLOWED_ORIGINS` to your frontend URL.

### Database Configuration (Supabase PostgreSQL)
1. Create a new Supabase project.
2. Open **SQL Editor** and run `backend/supabase/schema.sql`.
3. Copy your **Project URL** and **Service Role Key** (never the anon key on the backend!) into backend env vars:
   - `SUPABASE_URL=https://xxxx.supabase.co`
   - `SUPABASE_SERVICE_ROLE_KEY=eyJ...`
4. The backend automatically detects Supabase and switches from SQLite to PostgreSQL.

### Email Service Configuration (Choose One)
- **Resend (Recommended):**
  - `RESEND_API_KEY=re_...`
  - `EMAIL_FROM="Aeora <gifts@aeora.com>"`
- **SMTP (Gmail App Password, Zoho, Brevo, SES):**
  - `SMTP_HOST=smtp.gmail.com`
  - `SMTP_PORT=587`
  - `SMTP_SECURE=false`
  - `SMTP_USER=your@domain.com`
  - `SMTP_PASS=your-app-password`
  - `EMAIL_FROM="Aeora <your@domain.com>"`

Without email credentials, the app stays completely honest and returns HTTP `503` with a clear notice in the UI while Copy Link, WhatsApp, Instagram Story, and Card Download all work normally.

### Connecting Subdomain `gift.aeora.com` & SSL/HTTPS
1. In your hosting provider (Render or Vercel), add custom domain **`gift.aeora.com`**.
2. In your DNS provider for `aeora.com` (without touching `@` or `www`!), add the requested **`CNAME`** record:
   - **Host / Name:** `gift`
   - **Value / Target:** your host's target (e.g. `aeora-hug-in-an-envelope.onrender.com` or `cname.vercel-dns.com`)
3. Wait for DNS propagation (usually 5–30 minutes).
4. Render/Vercel automatically provisions and renews a free **Let's Encrypt SSL/HTTPS certificate**.
5. Update `PUBLIC_APP_URL=https://gift.aeora.com` and `ALLOWED_ORIGINS=https://gift.aeora.com` in backend env vars.
