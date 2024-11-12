# FlowSync — Multi-Tenant SaaS Workflow & Webhook Engine

A production-ready workflow automation platform where teams can visually build webhook-driven pipelines using a drag-and-drop node editor. Incoming webhooks are ingested instantly and processed asynchronously with automatic retries and dead-letter queuing.

## Features

- **Visual Workflow Builder** — drag-and-drop canvas with Trigger, Filter, Action, and Delay nodes
- **Multi-Tenant Architecture** — every workspace is fully isolated by `organizationId` at the DB and API layer
- **Async Execution Engine** — BullMQ queues with exponential backoff retries (up to 5 attempts) and dead-letter tracking
- **Live Execution Logs** — per-step trace viewer that polls every 5s, showing payload, node status, and errors
- **RBAC Auth** — JWT-based auth with owner / admin / member roles enforced on every mutation
- **Webhook Ingestion** — unique endpoint per workflow, responds 200 in milliseconds, processes async

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, TypeScript, Vite, React Flow, Tailwind CSS |
| State / Data | Zustand, TanStack Query |
| Backend | Node.js, Express, TypeScript |
| Queue | BullMQ + Redis (Upstash in prod) |
| Database | MongoDB + Mongoose (Atlas in prod) |
| Validation | Zod |
| Testing | Vitest, Supertest |
| DevOps | Docker, Docker Compose |

## Getting Started

### With Docker (recommended)

```bash
git clone https://github.com/kirithikask/saas
cd saas
cp backend/.env.example backend/.env
docker-compose up --build
```

API runs on `http://localhost:5000`, UI on `http://localhost:5173`

### Manual

```bash
# backend
cd backend
npm install
cp .env.example .env   # fill in your values
npm run dev

# worker (separate terminal)
npm run worker

# frontend
cd ../frontend
npm install
npm run dev
```

## API Reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | — | Create account + org |
| POST | `/api/auth/login` | — | Get JWT |
| GET | `/api/workflows` | JWT | List workflows |
| POST | `/api/workflows` | JWT + admin | Create workflow |
| PUT | `/api/workflows/:id` | JWT + admin | Update / save canvas |
| DELETE | `/api/workflows/:id` | JWT + admin | Delete workflow |
| POST | `/api/webhooks/:endpoint` | — | Trigger workflow execution |
| GET | `/api/logs/workflow/:id` | JWT | Paginated execution logs |

## Webhook Payload Format

```json
{
  "event": "payment.success",
  "data": {
    "amount": 2999,
    "currency": "INR",
    "customerId": "cust_123"
  }
}
```

## Load Testing

```bash
# fire 200 concurrent webhooks at your ingestion endpoint
npx artillery quick --count 200 --num 10 http://localhost:5000/api/webhooks/<your-endpoint>
```

## Deployment

- **Frontend** → Vercel
- **Backend + Worker** → Render (two services, same repo)
- **MongoDB** → MongoDB Atlas (free tier)
- **Redis** → Upstash (free serverless Redis)
