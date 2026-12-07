# Shri Durga Kadalai Mittai

Online store for traditional Tamil sweets — kadalai mittai, koko mittai, chikki, candies and more.
Family-managed, with online orders (prepaid and COD with advance) and in-shop sales tracked in one inventory.

## Tech stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React + Vite, Tailwind CSS, React Router, Axios |
| Backend    | Node.js + Express, Zod            |
| Database   | PostgreSQL (Docker), Drizzle ORM  |
| Payments   | Razorpay (later)                  |
| Images     | Cloudinary (later)                |

## Run locally

Requirements: Node.js 20.19+, Docker.

```bash
# 1. Backend environment (first time only) — then set your own password in backend/.env
cp backend/.env.example backend/.env

# 2. Start PostgreSQL (port 5433)
docker compose up -d

# 3. Backend → http://localhost:5050
cd backend && npm install
npm run db:migrate && npm run db:seed   # first time only
npm run dev

# 4. Frontend → http://localhost:5180 (in a second terminal)
cd frontend && npm install && npm run dev
```

Open http://localhost:5180 — it should say **Backend connected ✓ · Database: connected**.

| Command                         | Where      | What it does                      |
|---------------------------------|------------|-----------------------------------|
| `npm run dev`                   | backend    | API with auto-restart (nodemon)   |
| `npm run db:generate`           | backend    | Create a migration from the schema|
| `npm run db:migrate`            | backend    | Apply migrations to the database  |
| `npm run db:seed`               | backend    | Add starter categories & products |
| `npm run dev` / `npm run build` | frontend   | Dev server / production build     |
| `docker compose down`           | root       | Stop the database (data is kept)  |

## API

| Method | Endpoint                    | Description |
|--------|-----------------------------|-------------|
| GET    | `/api/health`               | Backend + database status |
| GET    | `/api/categories`           | Active categories with product counts |
| GET    | `/api/products`             | Product list. Query: `category` (slug), `search`, `featured=true`, `sort` (`name`, `price_asc`, `price_desc`, `newest`), `page`, `limit` (max 50) |
| GET    | `/api/products/:slug`       | Product details with variants (price, available stock) and images |

## Project structure

```
├── frontend/              React app
│   ├── public/
│   └── src/
│       ├── assets/  components/  layouts/  pages/  features/  hooks/
│       ├── services/api.js    Axios client (calls /api, proxied to the backend)
│       └── App.jsx
├── backend/               Express API
│   ├── drizzle.config.js
│   └── src/
│       ├── config/        env.js (validated env vars), db.js (Postgres + Drizzle)
│       ├── middleware/    errorHandler.js, validate.js (Zod request validation)
│       ├── db/schema/     Drizzle tables: users, catalog, inventory, orders
│       ├── db/seed.js     Starter categories and products
│       ├── controllers/       One folder per feature:
│       │   └── customer_details/
│       │       ├── api/          one .js file per endpoint handler
│       │       ├── query/        database queries
│       │       ├── validation/   Zod schemas
│       │       └── route.js      the feature's routes
│       ├── routes.js      Mounts every module's route.js under /api
│       └── server.js
├── database/migrations/   Generated SQL migrations
└── docker-compose.yml     Local PostgreSQL
```
