# PrintX Zone – Next.js MVP

## Quick start (easiest – Docker for DB)
1) Install Docker Desktop.  
2) Start database: `docker compose up -d db`  
3) Create tables:  
```
DATABASE_URL=postgresql://pxz:pxzpass@localhost:5432/printxzone?schema=public npx prisma migrate dev
```
4) (Optional) Seed demo data: `npm run seed`  
5) Start app: `npm run dev` → open http://localhost:3000

## Env
Copy `.env.example` to `.env` and fill secrets when needed (JWT, S3, payment gateways).

## What’s included
- Next.js app router
- Prisma + PostgreSQL schema (Users, Designers, Products, Orders, Payouts, KYC)
- API routes: orders/create, payments webhooks, S3 presigns
- Minimal auth (JWT cookie) & 18+ gate placeholder
