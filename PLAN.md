# Plan — auth-tests-lab

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Runtime | Node.js + TypeScript |
| Frontend | React + Vite |
| Backend | Express |
| Database | SQLite + Prisma |
| Auth | bcrypt + JWT + Zod |
| Testes unit/integration | Vitest + Supertest |
| Testes de componente | Vitest + Testing Library + MSW |
| Testes E2E | Playwright |
| Mono | npm workspaces + `@auth/shared` |

---

## Roadmap — 6 Ondas

### Onda 1 — Setup do monorepo ✅ CONCLUÍDA
### Onda 2 — Backend: endpoints de auth ✅ CONCLUÍDA

- [x] 2.1 — Criar `backend/src/lib/`
- [x] 2.2 — Criar `backend/src/lib/prisma.ts`
- [x] 2.3 — Criar `backend/src/lib/jwt.ts`
- [x] 2.4 — Criar `backend/src/schemas/`
- [x] 2.5 — Criar `backend/src/schemas/auth.schema.ts`
- [x] 2.6 — Criar `backend/src/services/`
- [x] 2.7 — Criar `backend/src/services/auth.service.ts`
- [x] 2.8 — Criar `backend/src/middleware/`
- [x] 2.9 — Criar `backend/src/middleware/auth.middleware.ts`
- [x] 2.10 — Criar `backend/src/routes/`
- [x] 2.11 — Criar `backend/src/routes/auth.routes.ts`
- [x] 2.12 — Atualizar `backend/src/app.ts`
### Onda 3 — Testes do backend ✅ CONCLUÍDA
- [x] 3.1 — Criar `backend/tests/helpers/db.ts` (prisma + cleanDb) ✅ banco separado test.db
- [x] 3.2 — Criar `backend/tests/helpers/factories.ts` (dados de teste)
- [x] 3.3 — Criar `backend/tests/unit/auth.service.test.ts` (7 testes ✅)
- [x] 3.4 — Criar `backend/tests/unit/jwt.test.ts` (2 testes ✅)
- [x] 3.5 — Criar `backend/tests/integration/setup.ts`
- [x] 3.6 — Criar `backend/tests/integration/register.test.ts` (4 testes ✅)
- [x] 3.7 — Criar `backend/tests/integration/login.test.ts` (3 testes ✅)
- [x] 3.8 — Criar `backend/tests/integration/me.test.ts` (3 testes ✅)
### Onda 4 — Frontend: telas de auth ✅ CONCLUÍDA
- [x] 4.1 — Criar `frontend/src/services/api.ts`
- [x] 4.2 — Criar `frontend/src/context/AuthContext.tsx`
- [x] 4.3 — Criar `frontend/src/hooks/useAuth.ts`
- [x] 4.4 — Criar `frontend/src/components/LoginForm.tsx`
- [x] 4.5 — Criar `frontend/src/components/RegisterForm.tsx`
- [x] 4.6 — Criar `frontend/src/components/ProtectedRoute.tsx`
- [x] 4.7 — Criar `frontend/src/pages/Login.tsx`
- [x] 4.8 — Criar `frontend/src/pages/Register.tsx`
- [x] 4.9 — Criar `frontend/src/pages/Dashboard.tsx`
- [x] 4.10 — Atualizar `frontend/src/App.tsx`
- [x] 4.11 — `tsc --noEmit` no frontend
### Onda 5 — Testes do frontend ✅ CONCLUÍDA
- [x] 5.1 — Criar `frontend/tests/helpers/server.ts`
- [x] 5.2 — Criar `frontend/tests/helpers/handlers.ts`
- [x] 5.3 — Criar `frontend/tests/components/LoginForm.test.tsx` (4 testes ✅)
- [x] 5.4 — Criar `frontend/tests/components/RegisterForm.test.tsx` (5 testes ✅)
- [x] 5.5 — Criar `frontend/tests/hooks/useAuth.test.tsx` (5 testes ✅)
- [x] 5.6 — Rodar testes e verificar
### Onda 6 — Testes E2E ✅ EM ANDAMENTO
- [x] 6.1 — Instalar `concurrently` no e2e
- [x] 6.2 — Atualizar `e2e/playwright.config.ts`
- [x] 6.3 — Criar `e2e/tests/auth.setup.ts`
- [x] 6.4 — Criar `e2e/tests/register.spec.ts`
- [x] 6.5 — Criar `e2e/tests/login.spec.ts`
- [x] 6.6 — Criar `e2e/tests/protected.spec.ts`
- [x] 6.7 — Rodar testes e verificar

---

## Onda 1 — Micro-ações

### 1.1 — Pasta raiz + package.json
- [x] 1.1.1 — Criar `auth-tests-lab/`
- [x] 1.1.2 — Criar `package.json` raiz (workspaces)

### 1.2 — TypeScript base
- [x] 1.2.1 — Criar `tsconfig.base.json`

### 1.3 — packages/shared/
- [x] 1.3.1 — Criar `packages/shared/`
- [x] 1.3.2 — Criar `packages/shared/package.json`
- [x] 1.3.3 — Criar `packages/shared/tsconfig.json`
- [x] 1.3.4 — Criar `packages/shared/src/types.ts`
- [x] 1.3.5 — Criar `packages/shared/src/index.ts`

### 1.4 — Backend inicial
- [x] 1.4.1 — Criar `backend/`
- [x] 1.4.2 — Criar `backend/package.json`
- [x] 1.5.1 — Criar `backend/tsconfig.json`
- [x] 1.6.1 — Criar `backend/prisma/`
- [x] 1.6.2 — Criar `backend/prisma/schema.prisma`
- [x] 1.7.1 — Criar `backend/.env`
- [x] 1.8.1 — Criar `backend/.env.example`
- [x] 1.9.1 — Criar `.gitignore`
- [x] 1.9.5 — `git init`
- [x] 1.10.1 — Criar `backend/vitest.config.ts`
- [x] 1.11.1 — Criar `backend/src/`
- [x] 1.11.2 — Criar `backend/src/app.ts`
- [x] 1.12.1 — Criar `backend/src/server.ts`

### 1.13 — npm install
- [x] 1.13.1 — `npm install`

### 1.14 — Prisma
- [x] 1.14.1 — `prisma generate`
- [x] 1.14.2 — `prisma migrate dev --name init`

### 1.15 — Backend: pastas de teste
- [x] 1.15.1 — Criar `backend/tests/`
- [x] 1.15.2 — Criar `backend/tests/unit/`
- [x] 1.15.3 — Criar `backend/tests/integration/`

### 1.16 — Frontend: scaffold
- [x] 1.16.1 — `npm create vite@latest frontend -- --template react-ts`

### 1.17 — Frontend: dependências
- [x] 1.17.1 — Instalar `react-router-dom`
- [x] 1.17.2 — Instalar deps de teste (vitest, testing-library, msw, jsdom)

### 1.18 — Frontend: vitest config
- [x] 1.18.1 — Criar `frontend/vitest.config.ts`

### 1.19 — Frontend: test setup
- [x] 1.19.1 — Criar `frontend/tests/`
- [x] 1.19.2 — Criar `frontend/tests/setup.ts`

### 1.20 — Frontend: limpar boilerplate
- [x] 1.20.1 — Deletar App.css, index.css, assets/
- [x] 1.20.2 — Sobrescrever `frontend/src/App.tsx`

### 1.21 — Frontend: pastas de organização
- [x] 1.21.1 — Criar `frontend/src/components/`
- [x] 1.21.2 — Criar `frontend/src/pages/`
- [x] 1.21.3 — Criar `frontend/src/context/`
- [x] 1.21.4 — Criar `frontend/src/hooks/`
- [x] 1.21.5 — Criar `frontend/src/services/`

### 1.22 — Frontend: pastas de teste
- [x] 1.22.1 — Criar `frontend/tests/components/`
- [x] 1.22.2 — Criar `frontend/tests/hooks/`

### 1.23 — E2E setup
- [x] 1.23.1 — Criar `e2e/`
- [x] 1.23.2 — Criar `e2e/package.json`
- [x] 1.23.3 — Criar `e2e/tsconfig.json`
- [x] 1.23.4 — Criar `e2e/tests/`
- [x] 1.23.5 — Criar `e2e/playwright.config.ts`
- [x] 1.23.6 — `npx playwright install chromium`

### 1.24 — Scripts raiz + verificação
- [x] 1.24.1 — Adicionar scripts no `package.json` raiz
- [x] 1.24.2 — `npm install`
- [x] 1.24.3 — `tsc --noEmit` em todos os pacotes
- [x] 1.24.4 — `vitest run` no backend + frontend

---

## Itens de apoio
- [x] EXECUTION-GUIDE.md
- [x] PLAN.md (este arquivo)
