# PagoYo — Deploy Guide (Codespaces + Render + Vercel)

## Option A: GitHub Codespaces (instant public preview)
1) Push this repo to GitHub.
2) Open **Code → Open with Codespaces → New codespace**.
3) The container will install deps automatically (see `.devcontainer/postCreate.sh`).
4) In Codespaces open two terminals:
   - **Backend**: `cd backend && npm run start` → make port **3001** public.
   - **Frontend**: `cd frontend && npm run dev` → make port **3000** public.
5) Set `frontend/.env.local` (or env var `NEXT_PUBLIC_API_URL`) to your backend public URL.

## Option B: Backend on Render, Frontend on Vercel (free tiers)
**Backend (Render)**
- Click **New → Web Service → From Git**.
- Root Directory: `backend`
- Build: `npm install`
- Start: `npm run start`
- Env vars: `PORT=3001` (and CORS as needed)
- Deploy → Get the public backend URL.

**Frontend (Vercel)**
- Import GitHub repo.
- Add env var `NEXT_PUBLIC_API_URL=<your-render-backend-url>`.
- Deploy → Use the public URL Vercel gives you.

## Option C: Railway or Fly.io for backend
- Use `backend/Dockerfile`. Set `PORT=3001`. Point `NEXT_PUBLIC_API_URL` accordingly.

---
**Note:** This codebase is a prototype. Replace in-memory stores with Postgres/Redis, add auth, KYC/AML integrations, secure key mgmt, and audit Solana programs before production.
