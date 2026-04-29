# DEVELOPMENT PLAN: test gestion v1

## 1. ARCHITECTURE OVERVIEW

**Components:**
- **Frontend (React 18 + TypeScript):** SPA for project management, authentication, and project creation (with AI assistance).
- **Backend (Node.js 20 + NestJS):** Microservices:
  - **auth-service:** User authentication, JWT issuance/verification.
  - **project-service:** Project CRUD, including AI-assisted project creation.
- **Database:** PostgreSQL 15 (single DB, multiple schemas/tables).
- **Cache:** Redis 7 (JWT/session/refresh token storage).
- **API Gateway:** Nginx 1.25 (reverse proxy, SSL termination).
- **Containerization:** Docker 24, docker-compose v2.
- **Shared Modules:** DTOs, interfaces, and utility functions in `backend/shared/`.
- **Infrastructure:** Orchestrated via `docker-compose.yml`, with healthchecks and startup script.

**Models & Data Contracts:**  
Defined in SPEC.md §2 and mapped to:
- `backend/shared/dto/` (TypeScript interfaces for backend)
- `frontend/src/types/` (TypeScript interfaces for frontend)

**API Endpoints:**  
As per SPEC.md §3, strictly:
- `/api/auth/login`, `/api/auth/verify-token`
- `/api/projects` (CRUD)

**Folder Structure:**  
As per SPEC.md §4 and architecture notes:
```
project-root/
├── frontend/
│   ├── src/
│   └── Dockerfile
├── backend/
│   ├── shared/
│   │   ├── dto/
│   │   └── utils/
│   ├── auth-service/
│   │   ├── src/
│   │   ├── Dockerfile
│   ├── project-service/
│   │   ├── src/
│   │   ├── Dockerfile
├── nginx/
│   ├── nginx.conf
│   └── Dockerfile
├── docker-compose.yml
├── .env.example
├── .gitignore
├── .dockerignore
├── run.sh
├── README.md
└── docs/
    └── architecture.md
```

## 2. ACCEPTANCE CRITERIA

1. **End-to-end authentication:** User can log in via `/api/auth/login`, receives JWT/refresh token, and can access protected endpoints.
2. **Project creation (AI-assisted):** Authenticated user can create a project via `/api/projects` with AI-assisted suggestions and validation, both frontend and backend.
3. **Infrastructure up:** Running `./run.sh` brings up all services (Postgres, Redis, backend, frontend, Nginx), all healthchecks pass, and the web app is accessible at the documented URL.

---

## TEAM SCOPE (MANDATORY — PARSED BY THE PIPELINE)
Every executable item MUST include exactly one line at the end of the item block (after Validation):
**Role:** <role_id> (<category>)

---

## 3. EXECUTABLE ITEMS

---

### ITEM 1: Foundation — shared types, interfaces, DB schemas, config

**Goal:**  
Create all shared code and contracts required by backend and frontend services.  
Includes:  
- TypeScript interfaces for all models/DTOs (Project, User, Auth, etc.)
- Shared backend DTOs/interfaces (for NestJS services)
- Shared utility functions (e.g., JWT helpers)
- Environment variable validation/config
- PostgreSQL schema (projects, users, etc.) with indexes

**Files to create:**
- backend/shared/dto/project.dto.ts (create) — Project, ProjectCreate, ProjectUpdate interfaces
- backend/shared/dto/user.dto.ts (create) — User interface
- backend/shared/dto/auth.dto.ts (create) — LoginRequest, LoginResponse, VerifyTokenRequest, VerifyTokenResponse
- backend/shared/utils/jwt.ts (create) — JWT helper functions (sign, verify, decode)
- backend/shared/config.ts (create) — Environment variable validation and shared config/constants
- frontend/src/types/project.ts (create) — Project, ProjectCreate, ProjectUpdate interfaces (frontend)
- frontend/src/types/user.ts (create) — User interface (frontend)
- frontend/src/types/auth.ts (create) — LoginRequest, LoginResponse (frontend)
- backend/project-service/src/projects/project.entity.ts (create) — Project entity (NestJS)
- backend/project-service/src/projects/dto/project-create.dto.ts (create) — ProjectCreate DTO (NestJS)
- backend/project-service/src/projects/dto/project-update.dto.ts (create) — ProjectUpdate DTO (NestJS)
- backend/auth-service/src/users/user.entity.ts (create) — User entity (NestJS)
- backend/auth-service/src/auth/dto/login.dto.ts (create) — LoginRequest, LoginResponse DTOs (NestJS)
- backend/auth-service/src/auth/dto/verify-token.dto.ts (create) — VerifyTokenRequest, VerifyTokenResponse DTOs (NestJS)
- backend/project-service/src/db/schema.sql (create) — PostgreSQL schema for users, projects, indexes

**Tests required:**
- backend/shared/utils/__tests__/jwt.test.ts — Test JWT sign/verify/expiration
- backend/shared/config.test.ts — Test env var validation (missing/invalid cases)
- backend/project-service/src/db/schema.test.sql — Test schema constraints (unique, FK, etc.)

**Dependencies:** None

**Validation:**  
- Run `npm test` in `backend/shared/` to verify all shared utils and config pass tests.
- Apply `schema.sql` to a fresh Postgres instance; all tables and indexes are created, constraints enforced.

**Role:** role-tl (technical_lead)

---

### ITEM 2: Auth Service — JWT login, token verification, user model

**Goal:**  
Implement the authentication microservice (`auth-service`) with:
- POST `/api/auth/login` (LoginRequest → LoginResponse)
- POST `/api/auth/verify-token` (VerifyTokenRequest → VerifyTokenResponse)
- User entity/service
- JWT issuance/verification (using shared utils)
- Redis integration for refresh tokens
- Healthcheck endpoint
- Structured logging, error handling, env validation

**Files to create:**
- backend/auth-service/src/main.ts (create) — NestJS entry point
- backend/auth-service/src/app.module.ts (create) — Root module
- backend/auth-service/src/auth/auth.controller.ts (create) — Auth endpoints
- backend/auth-service/src/auth/auth.service.ts (create) — Auth logic (login, verify, JWT)
- backend/auth-service/src/auth/dto/login.dto.ts (already in Item 1)
- backend/auth-service/src/auth/dto/verify-token.dto.ts (already in Item 1)
- backend/auth-service/src/users/user.entity.ts (already in Item 1)
- backend/auth-service/src/users/user.service.ts (create) — User lookup/validation
- backend/auth-service/src/redis/redis.service.ts (create) — Redis integration
- backend/auth-service/Dockerfile (create) — Multi-stage build, EXPOSE 8001, COPY ../shared
- backend/auth-service/tsconfig.json (create) — TypeScript config
- backend/auth-service/.env.example (create) — Service env vars
- backend/auth-service/tests/auth.controller.test.ts (create) — Tests for login/verify endpoints
- backend/auth-service/tests/user.service.test.ts (create) — User service tests

**Dependencies:** Item 1

**Validation:**  
- Run `npm test` in `backend/auth-service/` — all tests pass.
- Start service, POST to `/api/auth/login` with valid/invalid credentials, receive correct responses.
- Healthcheck endpoint returns status OK.

**Role:** role-be-auth (backend_developer)

---

### ITEM 3: Project Service — Project CRUD, AI-assisted creation, validation

**Goal:**  
Implement the project management microservice (`project-service`) with:
- GET `/api/projects` (list projects, JWT required)
- POST `/api/projects` (create project, JWT required, AI-assisted suggestions)
- GET `/api/projects/:id` (get project by id, JWT required)
- PATCH `/api/projects/:id` (update project, JWT required)
- DELETE `/api/projects/:id` (delete project, JWT required)
- Project entity/service
- PostgreSQL integration (using schema from Item 1)
- Redis integration (for caching, if needed)
- Healthcheck endpoint
- Structured logging, error handling, env validation
- Input validation (backend)
- AI-assisted project creation (suggest fields/templates based on mock/hardcoded logic, as no AI infra is specified in SPEC.md)

**Files to create:**
- backend/project-service/src/main.ts (create) — NestJS entry point
- backend/project-service/src/app.module.ts (create) — Root module
- backend/project-service/src/projects/project.controller.ts (create) — Project endpoints
- backend/project-service/src/projects/project.service.ts (create) — Project logic (CRUD, AI-assist)
- backend/project-service/src/projects/project.entity.ts (already in Item 1)
- backend/project-service/src/projects/dto/project-create.dto.ts (already in Item 1)
- backend/project-service/src/projects/dto/project-update.dto.ts (already in Item 1)
- backend/project-service/src/postgres/postgres.service.ts (create) — PostgreSQL integration
- backend/project-service/src/redis/redis.service.ts (create) — Redis integration
- backend/project-service/Dockerfile (create) — Multi-stage build, EXPOSE 8002, COPY ../shared
- backend/project-service/tsconfig.json (create) — TypeScript config
- backend/project-service/.env.example (create) — Service env vars
- backend/project-service/tests/project.controller.test.ts (create) — Tests for CRUD endpoints, AI-assist
- backend/project-service/tests/project.service.test.ts (create) — Project service tests

**Dependencies:** Item 1

**Validation:**  
- Run `npm test` in `backend/project-service/` — all tests pass.
- Start service, POST to `/api/projects` with valid/invalid data, receive correct responses and AI suggestions.
- Healthcheck endpoint returns status OK.

**Role:** role-be-project (backend_developer)

---

### ITEM 4: Frontend — Core (auth, project creation, validation, state hooks)

**Goal:**  
Implement the React frontend with:
- Auth flow (login, JWT/refresh token handling)
- Project creation form (AI-assisted suggestions, validation)
- Project list and detail views
- State management hooks (useAuth, useProjects)
- API clients for auth and projects
- Components: LoginForm, ProjectForm, ProjectList
- TypeScript types (already in Item 1)
- Responsive design, error handling, input validation (frontend)
- Healthcheck endpoint (if needed for container)

**Files to create:**
- frontend/src/main.tsx (create) — React entry point
- frontend/src/App.tsx (create) — Root component
- frontend/src/api/auth.ts (create) — Auth API client
- frontend/src/api/projects.ts (create) — Projects API client
- frontend/src/hooks/useAuth.ts (create) — Auth state hook
- frontend/src/hooks/useProjects.ts (create) — Projects state hook
- frontend/src/components/LoginForm.tsx (create) — Login form
- frontend/src/components/ProjectForm.tsx (create) — Project create/edit form (AI suggestions)
- frontend/src/components/ProjectList.tsx (create) — Project list UI
- frontend/public/index.html (create) — HTML entry point
- frontend/Dockerfile (create) — Multi-stage build, EXPOSE 3000
- frontend/tsconfig.json (create) — TypeScript config
- frontend/.env.example (create) — Frontend env vars
- frontend/tests/LoginForm.test.tsx (create) — Login form tests
- frontend/tests/ProjectForm.test.tsx (create) — Project form tests (validation, AI suggestions)
- frontend/tests/ProjectList.test.tsx (create) — Project list tests

**Dependencies:** Item 1

**Validation:**  
- Run `npm test` in `frontend/` — all tests pass.
- Start frontend, user can log in, create project (with AI suggestions), view project list.
- Responsive UI, validation errors shown as per requirements.

**Role:** role-fe (frontend_developer)

---

### ITEM 5: Nginx API Gateway — Reverse proxy, SSL termination

**Goal:**  
Implement the Nginx API Gateway as reverse proxy for all backend services and frontend, with:
- Routing rules for `/api/auth`, `/api/projects`, and frontend SPA
- SSL termination (self-signed for dev)
- Healthcheck endpoint (if needed)
- Dockerfile for Nginx

**Files to create:**
- nginx/nginx.conf (create) — Nginx config with routing for all services
- nginx/Dockerfile (create) — Nginx container build, EXPOSE 80/443

**Dependencies:** None (runs independently, but routes to other services)

**Validation:**  
- Start Nginx container, verify routing to backend/frontend works.
- SSL endpoint responds (self-signed cert for dev).
- Accessing `/` serves frontend, `/api/auth` and `/api/projects` proxy to correct backend.

**Role:** role-devops-nginx (devops_support)

---

### ITEM 6: Infrastructure & Deployment

**Goal:**  
Complete Docker orchestration and documentation for local development and deployment:
- Compose file for all services (Postgres, Redis, backend, frontend, Nginx)
- Healthchecks for every service
- depends_on with service_healthy
- .env.example with all variables and descriptions
- .gitignore, .dockerignore
- run.sh: validates Docker, builds, starts, waits for healthy, prints access URL
- README.md: setup, run, endpoints, troubleshooting
- docs/architecture.md: system diagram and component descriptions

**Files to create:**
- docker-compose.yml (create) — All services, healthchecks, depends_on
- .env.example (create) — All env vars with descriptions
- .gitignore (create) — Exclude node_modules, dist, .env, etc.
- .dockerignore (create) — Exclude node_modules, .git, *.log, dist
- run.sh (create) — Startup script as per requirements
- README.md (create) — Project documentation
- docs/architecture.md (create) — Architecture diagram and component descriptions

**Dependencies:** All previous items

**Validation:**  
- Run `./run.sh` from project root: all services build and start, healthchecks pass, app accessible at documented URL, all endpoints respond.

**Role:** role-devops (devops_support)

---