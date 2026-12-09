# OIMS — Final Full-Stack Deployment Package

Order & Inventory Management System for small businesses. Frontend: HTML/Tailwind/JavaScript. Backend: FastAPI + SQLAlchemy. Database: PostgreSQL. Currency display: PKR.

## Included capabilities
- Product catalogue, editing, archive and custom stock-in/stock-out adjustments
- Low-stock dashboard and stock movement ledger
- Multi-product sales orders with atomic stock deduction
- Order cancellation with stock restoration
- Printable invoice (browser Print / Save as PDF)
- Multi-product supplier purchases with atomic stock receiving
- Customer/supplier directory
- Customer credit ledger and payment recording with overpayment validation
- Dashboard, order history and purchase history
- PostgreSQL persistence (not browser localStorage)

## Important status
This is a deployable academic/demo prototype, **not yet a production accounting or public SaaS system**. It currently has no user login, roles, password reset, audit identity, supplier payable/payment ledger, tax handling, payment gateway, automated backups, or Alembic migrations. Do not store real customer-sensitive data or expose it publicly for real business use until authentication/authorization, backups, migrations, rate limiting and operational monitoring are added. The demo API currently allows anyone who can reach it to use its endpoints.

## Run locally with Docker (easiest)
1. Install Docker Desktop and start it.
2. In the project root, create a `.env` file containing `POSTGRES_PASSWORD=your-strong-local-password`.
3. Run `docker compose up --build`.
4. Open `http://localhost:8080`. API docs: `http://localhost:8000/docs`; health: `http://localhost:8000/health`.
5. The website uses `OIMS_Final_Website/config.js` to locate the API. The included config points to `http://127.0.0.1:8000`.

## Run locally without Docker
### Database
Create a PostgreSQL database named `oims_db` in pgAdmin.
### Backend
1. Open `OIMS_Backend` in VS Code.
2. Copy `.env.example` to `.env`, set `DATABASE_URL` to your local PostgreSQL connection string, and set `FRONTEND_ORIGINS=http://127.0.0.1:5500,http://localhost:5500`.
3. In a terminal: `py -m venv .venv` then `.venv\Scripts\Activate.ps1` then `pip install -r requirements.txt` then `uvicorn app.main:app --reload`.
### Frontend
Serve `OIMS_Final_Website` with VS Code Live Server (or any static server). Open the generated local URL. Keep `config.js` API URL set to `http://127.0.0.1:8000`.

## Deploy online (Netlify + Render + hosted PostgreSQL)
You need your own hosting accounts. This package cannot publish into your accounts automatically.

### 1. Create hosted PostgreSQL
Create a PostgreSQL database with a provider such as Neon or Render PostgreSQL. Copy its connection string. For SQLAlchemy/psycopg, use a URI beginning with `postgresql+psycopg://`. If your provider supplies `postgresql://`, change the prefix to `postgresql+psycopg://` and preserve its host, database, username, password and SSL query parameters. Never put database credentials in frontend files or GitHub.

### 2. Deploy backend to Render
1. Push this project folder to a private GitHub repository.
2. In Render, create a Web Service from that repository. Set root directory to `OIMS_Backend`, build command `pip install -r requirements.txt`, start command `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
3. Add environment variable `DATABASE_URL` with your hosted PostgreSQL connection string.
4. Add `FRONTEND_ORIGINS` with the exact future Netlify site URL, e.g. `https://your-oims-site.netlify.app`.
5. Deploy. Check `https://YOUR-API.onrender.com/health` and `/docs`.

### 3. Point frontend to deployed API
Edit `OIMS_Final_Website/config.js` and set: `window.OIMS_API_BASE = 'https://YOUR-API.onrender.com';` (no trailing slash). Commit/push this change.

### 4. Deploy frontend to Netlify
1. Import the same GitHub repository into Netlify.
2. Set base/publish directory to `OIMS_Final_Website`; no build command is required.
3. Deploy. Copy the final Netlify URL.
4. If the URL differs from the value used in Render, update Render's `FRONTEND_ORIGINS` to the exact Netlify URL and redeploy the API.
5. Open the website and check the Database Status label.

## First-use checklist
1. Add products with correct selling prices and opening stock.
2. Add sales orders; each order can contain multiple product lines.
3. Add supplier purchases; each purchase can contain multiple product lines and stock is increased.
4. Use the stock movement ledger to verify all stock changes.
5. Use Credit (Udhaar) for unpaid orders and record customer payments in the credit ledger.
6. Print invoices from the order history.

## Validation performed
- Python source compilation check.
- Frontend JavaScript syntax check.
- Docker Compose YAML parsing (where PyYAML is available).
- ZIP archive integrity check.
- No live hosted database credentials are available here, so a real PostgreSQL integration test and actual cloud deployment must be completed in your accounts.
