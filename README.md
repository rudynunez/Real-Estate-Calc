# Real Estate Calculator

An in-house real estate investment/affordability calculator. It condenses the
dense language of banking and real estate into a digestible profitability and
affordability analysis of a **target property** acquired via a loan (or a
combination of home-equity products).

Core ideas the app is built around:

- **Compare occupancy strategies** — owner-occupied, buy-and-hold rental, and
  house-hack — side by side.
- **Compare financing products** — conventional, owner-occupied financing,
  HELOC, home-equity loan, and cash-out refinance.
- **Classify every cost** as **unavoidable** vs **discretionary** (e.g. CapEx
  reserve is discretionary; principal & interest is unavoidable). This
  classification is a first-class domain concept.

> **Status: foundation / scaffold.** The app runs end to end (pages, MongoDB
> connection, domain models, API routes), but the financial calculation engine
> is a stub — `computeScenario` returns a zeroed, placeholder result. No real
> amortization, cash-flow, cap-rate, cash-on-cash, or DSCR math yet.

## Tech stack

- **Next.js (App Router) + TypeScript**
- **Tailwind CSS v4** + **shadcn/ui** (Base UI) components
- **MongoDB** via the official `mongodb` driver (cached connection)
- **Zod** as the single validation source (forms + persistence), with TS types
  derived via `z.infer`
- **react-hook-form** + `@hookform/resolvers`

## Prerequisites

- Node.js 20+
- A local **MongoDB** instance running (default `mongodb://127.0.0.1:27017`)

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.local.example .env.local
# edit .env.local if your MongoDB URI / DB name differ

# 3. Run the dev server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable      | Description                    | Example                     |
| ------------- | ----------------------------- | --------------------------- |
| `MONGODB_URI` | MongoDB connection string     | `mongodb://127.0.0.1:27017` |
| `MONGODB_DB`  | Database name used by the app | `real_estate_calc`          |

`.env.local` is gitignored; `.env.local.example` is committed as documentation.

## Scripts

| Command         | Description                |
| --------------- | -------------------------- |
| `npm run dev`   | Start the dev server       |
| `npm run build` | Production build           |
| `npm run start` | Serve the production build |
| `npm run lint`  | Run ESLint                 |

## Routes

| Route            | Purpose                                                       |
| ---------------- | ------------------------------------------------------------- |
| `/`              | Dashboard — lists saved scenarios                             |
| `/property`      | Input placeholder (Borrower / Property / Strategy / Loan)     |
| `/compare`       | Side-by-side comparison; distinguishes unavoidable vs disc.   |
| `/api/health`    | `GET` → pings MongoDB, returns `{ ok: true }`                 |
| `/api/scenarios` | `GET` list / `POST` create scenarios (`scenarios` collection) |

Quick check that MongoDB is wired up:

```bash
curl http://localhost:3000/api/health
# {"ok":true,"db":"real_estate_calc"}
```

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx            # root layout + nav shell
│  ├─ page.tsx              # dashboard (saved scenarios)
│  ├─ property/page.tsx     # input placeholder
│  ├─ compare/page.tsx      # comparison placeholder
│  └─ api/
│     ├─ health/route.ts    # Mongo ping
│     └─ scenarios/route.ts # scenarios CRUD stub
├─ components/
│  ├─ ui/                   # shadcn components
│  ├─ nav.tsx
│  └─ compare/              # ComparisonColumn, CostRow
├─ lib/
│  ├─ db/mongodb.ts         # cached MongoClient (dev-safe singleton)
│  ├─ calc/
│  │  ├─ engine.ts          # computeScenario(...) — STUB
│  │  └─ costs.ts           # default classified cost catalog
│  ├─ schemas/              # Zod domain models (source of truth)
│  │  ├─ borrower.ts, property.ts, loan.ts, cost.ts, scenario.ts
│  └─ format.ts
└─ types/                   # TS types derived from Zod (z.infer)
```

## Not yet implemented (future phases)

- Real financial math (amortization, cash flow, cap rate, cash-on-cash, DSCR,
  taxes).
- Full input field set and the wizard-vs-single-form interaction decision.
- Charts / visualizations and PDF/export.
- Authentication — intentionally none; this is a single shared in-house tool.
