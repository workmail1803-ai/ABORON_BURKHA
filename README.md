# ABORON — Modest Couture (Demo Storefront)

A premium, mobile-first demo e-commerce site for a Bangladeshi modest-fashion
shop selling **burkha, abaya, hijab, niqab, khimar & accessories**. Built as a
full storefront **+ admin console**, with a **simulated** payment layer for
bKash, Nagad, Visa/Mastercard and Cash on Delivery.

> **Sandbox / Demo only.** No real payment processor is ever contacted. No real
> card, wallet or personal data is handled — all phone numbers, card numbers and
> transaction IDs are obviously fake and generated for demonstration.

৳ All prices are in **Bangladeshi Taka** (currency locked to BDT).

---

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (custom brand design system — no default-Tailwind look)
- **Prisma + SQLite** (local file DB, seeded with demo data)
- **Framer Motion** (page/section reveals, drawers, modals)
- **Recharts** (admin revenue + payment-method charts)
- **lucide-react** icons; cookie-based demo session for the admin panel

---

## Quick start

```bash
# 1. Install dependencies (also runs `prisma generate`)
npm install

# 2. Create the SQLite DB and load demo data (19 products, customers, 30 orders)
npm run setup

# 3. Run the dev server
npm run dev
```

Open **http://localhost:3000**.

> If port 3000 is busy, run `npm run dev -- -p 3939` and use that port.

### Demo admin login

Visit **http://localhost:3000/admin** → you'll be sent to the login screen.

| Field    | Value      |
| -------- | ---------- |
| Username | `admin`    |
| Password | `aboron123`|

(Credentials live in `.env` as `ADMIN_USERNAME` / `ADMIN_PASSWORD`. The session
is a simple signed cookie — **not** real security.)

### Try the storefront

- Add items to the cart → **Checkout** → pick **bKash / Nagad / Card / COD**.
- bKash & Nagad open a styled wallet flow (enter any fake `017…` number → any
  4–5 digit PIN). Card accepts a test number like `4242 4242 4242 4242`.
- On confirm, a fake transaction ID is generated, the order is marked
  **Paid (Sandbox)** (or pending for COD), and you land on the confirmation page.
- Track any order at **/track** — for the demo data, try phone `01700000001`.

---

## Feature → page map

### Customer-facing

| Feature | Route | Notes |
| --- | --- | --- |
| Home (hero, categories, featured, new arrivals) | `/` | `src/app/(site)/page.tsx` |
| Shop with filters (category/size/colour/price) + sort | `/shop` | `?category=hijab`, `?sort=newest` supported |
| Product detail (gallery, size chart, related, add to cart) | `/product/[slug]` | |
| Cart (qty, remove, free-shipping progress) | `/cart` | localStorage-backed |
| Checkout (BD division/district, payment selector) | `/checkout` | |
| Payment simulation (bKash/Nagad wallet, Card, COD) | modal in checkout | `src/components/site/PaymentModal.tsx` |
| Order confirmation (status timeline, txn ID) | `/order/[id]` | |
| Order tracking (by order # or phone) | `/track` | status timeline |
| Login / Register (mocked) | `/login`, `/register` | client-only mock auth |
| Account | `/account` | |
| About (story, values, map placeholder) | `/about` | |
| Contact (form + map placeholder) | `/contact` | |

### Admin console (behind demo login)

| Feature | Route | Notes |
| --- | --- | --- |
| Dashboard (revenue chart, orders today, low-stock, payment breakdown) | `/admin` | Recharts area + donut |
| Products — add / edit / delete, stock, categories | `/admin/products` | modal CRUD |
| Orders — filter by status & payment method | `/admin/orders` | |
| Order detail — which gateway handled it, status updates | `/admin/orders/[id]` | |
| **Payment Gateways (centerpiece)** | `/admin/gateways` | per-gateway card: Sandbox badge, today's count/total, enable/disable toggle, drill-down transaction table |
| Customers list | `/admin/customers` | derived from orders |
| Settings (store info, shipping zones, currency locked to BDT) | `/admin/settings` | |

---

## Payment simulation — how it works

1. The checkout posts to **`POST /api/orders`** with the selected `paymentMethod`.
2. The server **recomputes totals from DB prices**, generates a plausible **fake
   reference** (e.g. a 10-char bKash-style `TrxID`, `NGD…`, `AUTH-…`, `COD-…`),
   writes the `Order` + a `Transaction` row, decrements stock, and upserts the
   customer.
3. Non-COD orders are marked `paid_sandbox`; COD is `pending` until an admin
   marks the order *Delivered*.
4. Every gateway is flagged **Sandbox Mode** in the UI. Disabling a gateway in
   `/admin/gateways` blocks it at checkout.

Nothing calls bKash/Nagad/card networks — those require live merchant
credentials and are intentionally **not** wired up.

---

## Project structure

```
aboron-store/
├── prisma/
│   ├── schema.prisma      # Product, Order, Transaction, Customer, GatewaySetting
│   └── seed.ts            # 19 products + customers + 30 orders/txns
├── src/
│   ├── app/
│   │   ├── (site)/        # customer storefront (Navbar/Footer chrome)
│   │   ├── admin/         # admin login + (panel) group (sidebar chrome)
│   │   └── api/           # orders + admin (auth, products, orders, gateways)
│   ├── components/        # site/, admin/, ui/, cart/, auth/
│   ├── lib/               # db, constants, format (৳), payments, auth, types
│   └── middleware.ts      # protects /admin/*
└── .env                   # DATABASE_URL + demo admin credentials
```

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run setup` | `prisma generate` + `db push` + seed (run once) |
| `npm run db:seed` | Re-seed (reset demo data) |
| `npm run db:reset` | Drop + recreate + re-seed |
| `npm run build` / `npm start` | Production build / serve |

---

## Deploy to Vercel

This repo is ready to deploy as-is:

1. Import the GitHub repo into Vercel (framework auto-detects **Next.js**, root
   directory = repo root).
2. Deploy. No environment variables are required — demo values are committed in
   `.env`, and `prisma generate` runs automatically on install.

**How the database works on Vercel:** Vercel's filesystem is read-only except
`/tmp`. The repo ships a **pre-seeded `prisma/dev.db`**; on cold start the app
copies it to `/tmp` and points Prisma there (`src/lib/db.ts`), so the storefront
**and** order placement / admin edits all work. Writes are *ephemeral* — they
reset on a cold start, which keeps the demo clean for every viewer. For a
persistent production DB, switch the Prisma datasource to Postgres
(Neon / Vercel Postgres) and set `DATABASE_URL`.

## Product images

Products use **real online photos** (free Pexels stock, hot-linked) so the demo
looks like a live store. Every image has an automatic fallback to the branded
SVG "demo image" if a URL ever fails to load (see
`src/components/ProductMedia.tsx`). To use the shop's own photography, edit a
product in **Admin → Products** and paste image URLs (one per line), or replace
the IDs in `prisma/seed.ts` and re-run `npm run db:seed`.

## Notes & constraints

- **Demo data**: re-run `npm run db:seed` anytime to reset to a clean state
  (placing orders / editing products mutates the SQLite DB).
- **Images**: products use on-brand SVG placeholders (a mihrab-arch + monogram),
  so the demo needs no external image hosting or API keys.
- **Fonts**: Cormorant Garamond (display), Inter (body), Hind Siliguri (Bangla),
  loaded via `next/font` (fetched & cached on first build).
- **Not production**: auth, payments and the contact/login forms are mocked for
  demonstration. Do not reuse the auth or payment patterns in a real store.
