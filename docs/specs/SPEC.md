# SPEC.md

## 1. TECHNOLOGY STACK

- **Backend**
  - Node.js v20.x
  - NestJS v10.x
  - TypeScript v5.x
  - PostgreSQL v15.x
  - Redis v7.x
- **Frontend**
  - React v18.x
  - TypeScript v5.x
- **API Gateway**
  - Nginx v1.25.x (reverse proxy, SSL termination)
- **Containerization & Orchestration**
  - Docker v24.x
  - docker-compose v2.x

---

## 2. DATA CONTRACTS

### Backend (NestJS/TypeScript)

#### Project Model

```typescript
// backend/project-service/src/projects/project.entity.ts
export interface Project {
  id: number;
  name: string;
  description: string;
  budget: number;
  status: 'pending' | 'active' | 'completed' | 'archived';
  createdAt: string; // ISO8601
  updatedAt: string; // ISO8601
  ownerId: number;
}
```

#### ProjectCreate DTO

```typescript
// backend/project-service/src/projects/dto/project-create.dto.ts
export interface ProjectCreate {
  name: string;
  description: string;
  budget: number;
}
```

#### ProjectUpdate DTO

```typescript
// backend/project-service/src/projects/dto/project-update.dto.ts
export interface ProjectUpdate {
  name?: string;
  description?: string;
  budget?: number;
  status?: 'pending' | 'active' | 'completed' | 'archived';
}
```

#### User Model

```typescript
// backend/auth-service/src/users/user.entity.ts
export interface User {
  id: number;
  email: string;
  passwordHash: string;
  fullName: string;
  createdAt: string; // ISO8601
  updatedAt: string; // ISO8601
}
```

#### Auth DTOs

```typescript
// backend/auth-service/src/auth/dto/login.dto.ts
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: number;
    email: string;
    fullName: string;
  };
}
```

#### Token Verification DTO

```typescript
// backend/auth-service/src/auth/dto/verify-token.dto.ts
export interface VerifyTokenRequest {
  token: string;
}

export interface VerifyTokenResponse {
  valid: boolean;
  userId?: number;
}
```

### Frontend (React/TypeScript)

#### Project Model

```typescript
// frontend/src/types/project.ts
export interface Project {
  id: number;
  name: string;
  description: string;
  budget: number;
  status: 'pending' | 'active' | 'completed' | 'archived';
  createdAt: string;
  updatedAt: string;
  ownerId: number;
}
```

#### ProjectCreate

```typescript
// frontend/src/types/project.ts
export interface ProjectCreate {
  name: string;
  description: string;
  budget: number;
}
```

#### ProjectUpdate

```typescript
// frontend/src/types/project.ts
export interface ProjectUpdate {
  name?: string;
  description?: string;
  budget?: number;
  status?: 'pending' | 'active' | 'completed' | 'archived';
}
```

#### User Model

```typescript
// frontend/src/types/user.ts
export interface User {
  id: number;
  email: string;
  fullName: string;
  createdAt: string;
  updatedAt: string;
}
```

#### Auth DTOs

```typescript
// frontend/src/types/auth.ts
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: number;
    email: string;
    fullName: string;
  };
}
```

---

## 3. API ENDPOINTS

### Auth Service (`/api/auth`)

- **POST** `/api/auth/login`
  - Request: `LoginRequest`
  - Response: `LoginResponse`
- **POST** `/api/auth/verify-token`
  - Request: `VerifyTokenRequest`
  - Response: `VerifyTokenResponse`

### Project Service (`/api/projects`)

- **GET** `/api/projects`
  - Auth: Bearer JWT
  - Response: `Project[]`
- **POST** `/api/projects`
  - Auth: Bearer JWT
  - Request: `ProjectCreate`
  - Response: `Project`
- **GET** `/api/projects/:id`
  - Auth: Bearer JWT
  - Response: `Project`
- **PATCH** `/api/projects/:id`
  - Auth: Bearer JWT
  - Request: `ProjectUpdate`
  - Response: `Project`
- **DELETE** `/api/projects/:id`
  - Auth: Bearer JWT
  - Response: `{ success: boolean }`

---

## 4. FILE STRUCTURE

### PORT TABLE

| Service             | Listening Port | Path                        |
|---------------------|---------------|-----------------------------|
| auth-service        | 8001          | backend/auth-service/       |
| project-service     | 8002          | backend/project-service/    |

### SHARED MODULES

| Shared path         | Imported by services                |
|---------------------|------------------------------------|
| backend/shared/     | auth-service, project-service       |

### FILE TREE

```
.
├── docker-compose.yml                # Multi-service orchestration
├── .env.example                     # Environment variables template
├── .gitignore                       # Git ignore rules
├── README.md                        # Project documentation
├── run.sh                           # Root startup script
├── nginx/
│   ├── nginx.conf                   # Nginx reverse proxy config
│   └── Dockerfile                   # Nginx container build
├── backend/
│   ├── shared/                      # Shared TypeScript modules
│   │   ├── dto/                     # Shared DTOs/interfaces
│   │   │   ├── project.dto.ts       # Project DTOs
│   │   │   ├── user.dto.ts          # User DTOs
│   │   │   └── auth.dto.ts          # Auth DTOs
│   │   └── utils/                   # Shared utility functions
│   │       └── jwt.ts               # JWT helpers
│   ├── auth-service/
│   │   ├── src/
│   │   │   ├── main.ts              # NestJS entry point
│   │   │   ├── app.module.ts        # Root module
│   │   │   ├── auth/                # Auth module
│   │   │   │   ├── auth.controller.ts
│   │   │   │   ├── auth.service.ts
│   │   │   │   └── dto/
│   │   │   │       ├── login.dto.ts
│   │   │   │       └── verify-token.dto.ts
│   │   │   ├── users/               # User module
│   │   │   │   ├── user.entity.ts
│   │   │   │   └── user.service.ts
│   │   │   └── redis/               # Redis integration
│   │   │       └── redis.service.ts
│   │   ├── Dockerfile               # Auth service container build
│   │   ├── tsconfig.json            # TypeScript config
│   │   └── .env.example             # Auth service env vars
│   ├── project-service/
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   ├── projects/
│   │   │   │   ├── project.controller.ts
│   │   │   │   ├── project.service.ts
│   │   │   │   ├── project.entity.ts
│   │   │   │   └── dto/
│   │   │   │       ├── project-create.dto.ts
│   │   │   │       └── project-update.dto.ts
│   │   │   ├── postgres/            # PostgreSQL integration
│   │   │   │   └── postgres.service.ts
│   │   │   └── redis/               # Redis integration
│   │   │       └── redis.service.ts
│   │   ├── Dockerfile               # Project service container build
│   │   ├── tsconfig.json
│   │   └── .env.example
├── frontend/
│   ├── public/
│   │   └── index.html               # HTML entry point
│   ├── src/
│   │   ├── main.tsx                 # React entry point
│   │   ├── App.tsx                  # Root component
│   │   ├── api/
│   │   │   ├── auth.ts              # Auth API client
│   │   │   └── projects.ts          # Projects API client
│   │   ├── hooks/
│   │   │   ├── useAuth.ts           # Auth state hook
│   │   │   └── useProjects.ts       # Projects state hook
│   │   ├── components/
│   │   │   ├── ProjectList.tsx      # Project list UI
│   │   │   ├── ProjectForm.tsx      # Project create/edit form
│   │   │   └── LoginForm.tsx        # Login form
│   │   └── types/
│   │       ├── project.ts           # Project interfaces
│   │       ├── user.ts              # User interfaces
│   │       └── auth.ts              # Auth interfaces
│   ├── Dockerfile                   # Frontend container build
│   ├── tsconfig.json
│   └── .env.example
```

---

## 5. ENVIRONMENT VARIABLES

| Name                        | Type    | Description                                             | Example Value                |
|-----------------------------|---------|---------------------------------------------------------|------------------------------|
| NODE_ENV                    | string  | Node.js environment                                     | `development`                |
| PORT                        | number  | Service listening port                                  | `8001` (auth), `8002` (proj) |
| POSTGRES_HOST               | string  | PostgreSQL host                                         | `db`                         |
| POSTGRES_PORT               | number  | PostgreSQL port                                         | `5432`                       |
| POSTGRES_USER               | string  | PostgreSQL username                                     | `testuser`                   |
| POSTGRES_PASSWORD           | string  | PostgreSQL password                                     | `testpass`                   |
| POSTGRES_DB                 | string  | PostgreSQL database name                                | `testgestion`                |
| REDIS_HOST                  | string  | Redis host                                              | `redis`                      |
| REDIS_PORT                  | number  | Redis port                                              | `6379`                       |
| JWT_SECRET                  | string  | JWT signing secret                                      | `supersecretjwt`             |
| JWT_EXPIRES_IN              | string  | JWT expiration (e.g., 1h, 7d)                           | `1h`                         |
| REFRESH_TOKEN_EXPIRES_IN    | string  | Refresh token expiration                                | `7d`                         |
| FRONTEND_URL                | string  | Public frontend URL (CORS, redirects)                   | `http://localhost:3000`      |
| API_GATEWAY_URL             | string  | Public API Gateway URL                                  | `https://api.testgestion.com`|
| NGINX_PORT                  | number  | Nginx reverse proxy port                                | `443`                        |

---

## 6. IMPORT CONTRACTS

### Backend

- `from backend/shared/dto/project.dto import Project, ProjectCreate, ProjectUpdate`
- `from backend/shared/dto/user.dto import User`
- `from backend/shared/dto/auth.dto import LoginRequest, LoginResponse, VerifyTokenRequest, VerifyTokenResponse`
- `from backend/shared/utils/jwt import signJwt, verifyJwt`

#### Auth Service

- `from src/auth/auth.service import AuthService`
- `from src/auth/auth.controller import AuthController`
- `from src/users/user.service import UserService`
- `from src/redis/redis.service import RedisService`

#### Project Service

- `from src/projects/project.service import ProjectService`
- `from src/projects/project.controller import ProjectController`
- `from src/postgres/postgres.service import PostgresService`
- `from src/redis/redis.service import RedisService`

### Frontend

- `import { Project, ProjectCreate, ProjectUpdate } from './types/project'`
- `import { User } from './types/user'`
- `import { LoginRequest, LoginResponse } from './types/auth'`
- `import { useAuth } from './hooks/useAuth'`
- `import { useProjects } from './hooks/useProjects'`
- `import { ProjectList } from './components/ProjectList'`
- `import { ProjectForm } from './components/ProjectForm'`
- `import { LoginForm } from './components/LoginForm'`

---

## 7. FRONTEND STATE & COMPONENT CONTRACTS

### Shared State Primitives

#### Auth State Hook

```typescript
useAuth() → {
  user: User | null;
  accessToken: string | null;
  loading: boolean;
  error: string | null;
  login: (data: LoginRequest) => Promise<void>;
  logout: () => void;
}
```

#### Projects State Hook

```typescript
useProjects() → {
  projects: Project[];
  loading: boolean;
  error: string | null;
  createProject: (data: ProjectCreate) => Promise<void>;
  updateProject: (id: number, data: ProjectUpdate) => Promise<void>;
  deleteProject: (id: number) => Promise<void>;
  fetchProjects: () => Promise<void>;
  selectedProject: Project | null;
  selectProject: (id: number) => void;
}
```

### Reusable Components

#### ProjectList

```typescript
ProjectList props: {
  projects: Project[];
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
  deletingId: number | null;
  selectedProjectId: number | null;
}
```

#### ProjectForm

```typescript
ProjectForm props: {
  onSubmit: (data: ProjectCreate | ProjectUpdate) => void;
  loading: boolean;
  initialValues?: Project;
}
```

#### LoginForm

```typescript
LoginForm props: {
  onSubmit: (data: LoginRequest) => void;
  loading: boolean;
  error: string | null;
}
```

---

## 8. FILE EXTENSION CONVENTION

- **Frontend files:** `.tsx` (TypeScript React)
- **Backend files:** `.ts` (TypeScript)
- **Project language:** TypeScript (no JavaScript files)
- **Entry point:** `/src/main.tsx` (as referenced in `public/index.html`)

**All frontend files use `.tsx` or `.ts` extensions. No `.jsx` or `.js` files are permitted.**  
**All backend files use `.ts` extensions.**  
**No mixing of JavaScript and TypeScript.**