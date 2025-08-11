# PagoYo Multi‑Currency Exchange (Phase 1)

This repository contains a minimal **full‑stack prototype** of the PagoYo Phase 1 multi‑currency exchange.  It is designed as a starting point for your team to iterate on and deploy.  The architecture mirrors the blueprint we discussed:

* **Backend (Node/Express, TypeScript)** – exposes REST APIs for user signup, KYC submission, ACH deposit, FX quotes, swaps, withdrawals and a small admin interface for managing FX pairs, fees and limits.
* **Frontend (Next.js, TypeScript)** – simple web application providing screens for deposit, swap, withdraw and an admin console to manage FX pairs.  It interacts with the backend via fetch calls.
* **Solana Programs (Anchor skeleton)** – contains a stub of Anchor programs (`vault` and `exchange`) to illustrate how on‑chain components could be structured.  These are not compiled or deployed here but provide a starting point for Solana developers.

> **Note**: This prototype is intended for educational purposes.  It omits many production features such as persistent storage, real KYC/AML checks, secure key management, proper authentication, and integration with real payment rails.  You should treat it as a foundation and layer in the missing pieces before going live.

## Getting started

### Prerequisites

* [Node.js](https://nodejs.org/) (v18+).  This repository was developed with Node 22.  You will also need `npm` which ships with Node.
* [Yarn](https://yarnpkg.com/) or `npm` for installing packages.
* If you intend to work on the Solana programs, you will need [Rust](https://www.rust-lang.org/tools/install) and the [Anchor CLI](https://book.anchor-lang.com/) installed.  Those steps are optional for this prototype.

### Clone and install dependencies

```
git clone <repo-url> pagoyo_fullstack
cd pagoyo_fullstack

# Install backend dependencies
cd backend
npm install

# In a second terminal, install frontend dependencies
cd ../frontend
npm install
```

### Running the backend

The backend runs an Express server on port `3001` by default.  It stores all data in memory for demonstration purposes.

```
cd backend
npm run start
```

The server will log that it is listening on the configured port.  You can change the port by setting the `PORT` environment variable.

### Running the frontend

The frontend is a Next.js application.  During development it proxies API requests to the backend running on `http://localhost:3001`.

```
cd frontend
npm run dev
```

Navigate to `http://localhost:3000` in your browser.  You will see a simple landing page with links to the deposit, swap, withdrawal and admin screens.

### Project structure

```
pagoyo_fullstack/
├── README.md                – this file
├── backend/                 – Express backend
│   ├── package.json         – dependencies and scripts
│   ├── tsconfig.json        – TypeScript configuration
│   └── src/
│       └── server.ts        – entrypoint with all REST endpoints
├── frontend/                – Next.js frontend
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js       – proxy configuration
│   ├── pages/
│   │   ├── index.tsx        – landing page
│   │   ├── deposit.tsx      – deposit form
│   │   ├── swap.tsx         – swap form
│   │   ├── withdraw.tsx     – withdrawal form
│   │   └── admin/
│   │       ├── index.tsx    – admin dashboard
│   │       └── pairs.tsx    – manage FX pairs
│   └── components/          – reusable React components
│       ├── Navbar.tsx
│       └── Footer.tsx
└── programs/                – anchor program stubs (optional)
    ├── Anchor.toml
    ├── Cargo.toml
    └── programs/
        ├── vault/
        │   └── src/lib.rs   – vault program skeleton
        └── exchange/
            └── src/lib.rs   – exchange program skeleton
```

## Roadmap

This prototype implements only the core flows.  To get to a production-ready system you will need to:

* Replace the in‑memory data structures with a database (PostgreSQL, Redis, etc.).
* Implement proper authentication/authorization (JWT, sessions, etc.).
* Integrate a real KYC/AML provider and PSP for ACH and BOB rails.
* Harden the FX engine with oracles, DEX quotes and proper risk controls.
* Complete and audit the Solana programs before deploying to mainnet.
* Implement a mobile app (React Native or Flutter) as outlined in the blueprint.
