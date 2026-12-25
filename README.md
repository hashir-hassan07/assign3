# Common Goods

A minimal PERN storefront with a React/Redux frontend and an Express/PostgreSQL API. It includes a searchable, sortable, paginated product table; category filtering; sign-in protected account, cart, and orders pages; a backend-synchronized cart; and mock-payment checkout.

## Requirements

- Node.js 20+
- PostgreSQL 14+

## Start the backend

Create a PostgreSQL database named `common_goods`, then:

```powershell
cd backend
Copy-Item .env.example .env
```

Set `DATABASE_URL` and replace `JWT_SECRET` in `backend/.env`. Use `PGSSLMODE=require` if your hosted PostgreSQL service requires TLS, then run:

```powershell
npm install
npm run dev
```

On startup, the API creates its tables and adds example categories, products, and a demo account.

## Start the frontend

In another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` requests to the backend at `http://localhost:4000`.

**Demo sign-in:** `hello@example.com` / `shop1234`

## API overview

- `POST /api/auth/login`
- `POST /api/auth/signup`
- `GET /api/categories`
- `GET /api/products` (`search`, `category`, `page`, `pageSize`, `sortBy`, `sortOrder`)
- `GET /api/cart`, `POST /api/cart/items`, `PATCH|DELETE /api/cart/items/:productId`
- `POST|GET /api/orders`
- `GET /api/dashboard`
"# assign-3-web" 
