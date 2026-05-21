# auth-tests-lab

Projeto didático de autenticação (register/login/JWT) com **3 camadas de teste**:

| Camada | Stack | Qtd |
|--------|-------|-----|
| Unitário + Integração | Vitest + Supertest | 19 testes |
| Componente + Hook | Vitest + Testing Library + MSW | 14 testes |
| E2E | Playwright | 5 testes |

---

## Setup inicial

```bash
# 1. Instalar dependências (raiz instala todos os workspaces)
npm install

# 2. Gerar Prisma Client + criar banco de desenvolvimento
cd backend
npx prisma generate
npx prisma migrate dev --name init
cd ..
```

---

## Rodar os testes

### Testes rápidos (Vitest — backend + frontend)

Esses não abrem navegador, rodam no terminal:

```bash
npm test
```

Roda 33 testes (19 backend + 14 frontend). Leva ~10s.

### Testes E2E (Playwright)

```bash
npm run test:e2e
```

O Playwright sobe backend + frontend automaticamente (concurrently) e testa tudo de ponta a ponta.

### Ver o E2E acontecendo no navegador (headed)

```bash
npm -w e2e test -- --headed
```

Abre o Chromium de verdade — vc vê o Playwright preenchendo formulários, clicando nos botões, navegando.

### UI do Playwright (gerenciar testes)

```bash
npm -w e2e run test:ui
```

Abre uma ferramenta no navegador da **máquina** pra gerenciar/debuggar os testes (timeline, logs, screenshots). Não é o app do projeto — é o debugger do Playwright.

---

## Rodar o app manualmente

```bash
# Terminal 1: backend (porta 3001)
npm run dev:backend

# Terminal 2: frontend (porta 5173)
npm run dev:frontend
```

Depois abrir `http://localhost:5173`.

---

## Estrutura

```
auth-tests-lab/
├── packages/shared/       # Tipos compartilhados (UserDTO, AuthResponse)
├── backend/
│   ├── src/
│   │   ├── routes/        # auth.routes.ts (POST /register, POST /login, GET /me)
│   │   ├── services/      # auth.service.ts (register, login, getMe)
│   │   ├── middleware/     # auth.middleware.ts (JWT verification)
│   │   ├── schemas/       # Zod validation
│   │   └── lib/           # Prisma client, JWT sign/verify
│   ├── tests/
│   │   ├── unit/          # auth.service.test.ts, jwt.test.ts
│   │   ├── integration/   # register.test.ts, login.test.ts, me.test.ts
│   │   └── helpers/       # db.ts (cleanDb), factories.ts
│   └── prisma/            # Schema + migrations + dev.db / test.db
├── frontend/
│   ├── src/
│   │   ├── components/    # LoginForm, RegisterForm, ProtectedRoute
│   │   ├── pages/         # Login, Register, Dashboard
│   │   ├── context/       # AuthContext (token + user state)
│   │   ├── hooks/         # useAuth
│   │   └── services/      # api.ts (fetch wrapper)
│   └── tests/
│       ├── components/    # LoginForm.test.tsx, RegisterForm.test.tsx
│       ├── hooks/         # useAuth.test.tsx
│       └── helpers/       # server.ts, handlers.ts (MSW)
└── e2e/
    ├── tests/
    │   ├── auth.setup.ts        # Cria usuário + salva storageState
    │   ├── register.spec.ts     # Fluxo completo de registro
    │   ├── login.spec.ts        # Fluxo completo de login
    │   └── protected.spec.ts    # Rota protegida (com/sem auth)
    └── playwright.config.ts     # WebServer + 3 projetos (setup, no-auth, authenticated)
```

---

## Possíveis problemas

### Porta 3001 ou 5173 ocupada
O webServer do Playwright usa `reuseExistingServer: true`. Se já tiver servidor rodando, ele reaproveita. Pra forçar restart, mude pra `false` no `playwright.config.ts`.

### Banco de teste corrompido
```bash
cd backend
rm -f prisma/test.db
npx prisma migrate deploy
```

### Testes E2E falham sem navegador
```bash
cd e2e
npx playwright install chromium
```
