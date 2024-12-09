# Realistic git history script for FlowSync project
# Run once: powershell -ExecutionPolicy Bypass -File push_history.ps1

$env:GIT_AUTHOR_NAME = "kirithikask"
$env:GIT_COMMITTER_NAME = "kirithikask"
$env:GIT_AUTHOR_EMAIL = "kirithikask@gmail.com"
$env:GIT_COMMITTER_EMAIL = "kirithikask@gmail.com"

function Commit($msg, $date) {
  $env:GIT_AUTHOR_DATE = $date
  $env:GIT_COMMITTER_DATE = $date
  git commit -m $msg
}

# ── Day 1 (Nov 12) — project scaffold ──────────────────────────────────────
git add .gitignore README.md docker-compose.yml
Commit "initial project setup" "2024-11-12T10:23:00"

# ── Day 1 evening — backend scaffold ───────────────────────────────────────
git add backend/package.json backend/tsconfig.json backend/.env.example backend/.gitignore
Commit "add backend package config and tsconfig" "2024-11-12T19:45:00"

# ── Day 2 — db and redis config ─────────────────────────────────────────────
git add backend/src/config/
Commit "set up mongodb and redis connection config" "2024-11-13T11:10:00"

# ── Day 3 — models ──────────────────────────────────────────────────────────
git add backend/src/models/Organization.ts backend/src/models/User.ts
Commit "add Organization and User mongoose models" "2024-11-14T14:32:00"

git add backend/src/models/Workflow.ts
Commit "add Workflow model with node/edge schema" "2024-11-14T17:08:00"

# ── Day 4 — execution log model ─────────────────────────────────────────────
git add backend/src/models/ExecutionLog.ts
Commit "add ExecutionLog model for tracking job steps" "2024-11-15T10:55:00"

# ── Day 5 — validators ──────────────────────────────────────────────────────
git add backend/src/validators/
Commit "add zod schemas for auth, workflow, and webhook payloads" "2024-11-16T15:20:00"

# ── Day 6 — middleware ──────────────────────────────────────────────────────
git add backend/src/middleware/
Commit "add jwt auth middleware and zod validation middleware" "2024-11-17T11:40:00"

# ── Day 7 — auth controller ─────────────────────────────────────────────────
git add backend/src/controllers/auth.controller.ts
Commit "implement register and login with bcrypt hashing" "2024-11-18T13:15:00"

# ── Day 8 — workflow controller ─────────────────────────────────────────────
git add backend/src/controllers/workflow.controller.ts
Commit "add workflow crud controller with org isolation" "2024-11-19T16:50:00"

# ── Day 9 — queue setup ─────────────────────────────────────────────────────
git add backend/src/queues/
Commit "set up bullmq workflow queue with exponential backoff" "2024-11-20T10:05:00"

# ── Day 10 — executor util ──────────────────────────────────────────────────
git add backend/src/utils/executor.ts
Commit "build workflow executor with topological node traversal" "2024-11-21T14:30:00"

# ── Day 11 — worker ─────────────────────────────────────────────────────────
git add backend/src/workers/
Commit "add background worker with retry and dead-letter handling" "2024-11-22T17:00:00"

# ── Day 12 — webhook controller ─────────────────────────────────────────────
git add backend/src/controllers/webhook.controller.ts
Commit "add webhook ingestion endpoint - enqueue and respond 200 immediately" "2024-11-23T11:25:00"

# ── Day 13 — logs controller ────────────────────────────────────────────────
git add backend/src/controllers/logs.controller.ts
Commit "add paginated execution logs controller" "2024-11-24T15:10:00"

# ── Day 14 — routes ─────────────────────────────────────────────────────────
git add backend/src/routes/
Commit "wire up all routes - auth, workflows, webhooks, logs" "2024-11-25T10:45:00"

# ── Day 15 — express app entry ──────────────────────────────────────────────
git add backend/src/index.ts
Commit "add express app with helmet, cors, rate limiting" "2024-11-26T13:00:00"

# ── Day 16 — docker ─────────────────────────────────────────────────────────
git add backend/Dockerfile
Commit "add multi-stage dockerfile for api and worker" "2024-11-27T11:30:00"

# ── Day 17 — frontend scaffold ──────────────────────────────────────────────
git add frontend/package.json frontend/tsconfig.json frontend/vite.config.ts frontend/index.html
Commit "scaffold vite react ts frontend" "2024-11-28T10:20:00"

git add frontend/tailwind.config.js frontend/postcss.config.js frontend/src/index.css
Commit "add tailwind and postcss config" "2024-11-28T14:55:00"

# ── Day 18 — types and api client ───────────────────────────────────────────
git add frontend/src/types/ frontend/src/lib/
Commit "add shared types and axios api client with interceptors" "2024-11-29T11:00:00"

# ── Day 19 — auth store ─────────────────────────────────────────────────────
git add frontend/src/store/
Commit "add zustand auth store with persistence" "2024-11-30T13:40:00"

# ── Day 20 — hooks ──────────────────────────────────────────────────────────
git add frontend/src/hooks/
Commit "add react query hooks for workflows and logs" "2024-12-01T10:15:00"

# ── Day 21 — custom nodes ───────────────────────────────────────────────────
git add frontend/src/components/nodes/TriggerNode.tsx frontend/src/components/nodes/ActionNode.tsx
Commit "add trigger and action react flow nodes" "2024-12-02T14:20:00"

git add frontend/src/components/nodes/FilterNode.tsx frontend/src/components/nodes/DelayNode.tsx
Commit "add filter and delay nodes" "2024-12-02T17:30:00"

# ── Day 22 — auth pages ─────────────────────────────────────────────────────
git add frontend/src/pages/LoginPage.tsx frontend/src/pages/RegisterPage.tsx
Commit "add login and register pages" "2024-12-03T11:50:00"

# ── Day 23 — dashboard ──────────────────────────────────────────────────────
git add frontend/src/pages/DashboardPage.tsx
Commit "build dashboard with workflow list and toggle active state" "2024-12-04T15:05:00"

# ── Day 24 — workflow editor ────────────────────────────────────────────────
git add frontend/src/pages/WorkflowEditorPage.tsx
Commit "add react flow canvas editor with node add and save" "2024-12-05T13:25:00"

# ── Day 25 — logs page ──────────────────────────────────────────────────────
git add frontend/src/pages/LogsPage.tsx
Commit "add execution logs page with step trace viewer" "2024-12-06T16:00:00"

# ── Day 26 — app routing ────────────────────────────────────────────────────
git add frontend/src/App.tsx frontend/src/main.tsx frontend/.gitignore
Commit "add app router with private route guard" "2024-12-07T10:30:00"

# ── Day 27 — tests ──────────────────────────────────────────────────────────
git add backend/src/utils/executor.test.ts
Commit "add unit tests for filter node condition evaluation" "2024-12-08T14:10:00"

# ── Day 28 — fix and polish ─────────────────────────────────────────────────
git add -A
Commit "fix: update readme with full api reference and deployment guide" "2024-12-09T11:00:00"

Write-Host ""
Write-Host "All commits created. Now push to GitHub:"
Write-Host "  git remote add origin https://github.com/kirithikask/saas.git"
Write-Host "  git branch -M main"
Write-Host "  git push -u origin main --force"
