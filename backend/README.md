# Inchara booking backend

Node.js, Express and PostgreSQL. Step 1: server, health check and database tables.

## Run locally

1. `cp .env.example .env`, then put your Neon connection string in `DATABASE_URL`.
2. `npm install`
3. `npm run db:setup` (creates the tables; safe to run again)
4. `npm run dev`, then open http://localhost:4000/api/health

Never commit `.env`.
