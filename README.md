# Test Gestion

A full-stack project management application with authentication and AI-assisted project creation.

## Architecture

- **Frontend**: React 18 + TypeScript (Vite)
- **Backend**: NestJS microservices (auth-service, project-service)
- **Database**: PostgreSQL 15
- **Cache**: Redis 7
- **API Gateway**: Nginx 1.25

## Quick Start

```bash
./run.sh
```

This will build and start all services. The application will be available at `http://localhost`.

## Services

| Service | Port | Description |
|---------|------|-------------|
| nginx | 80 | API Gateway and reverse proxy |
| auth-service | 8001 | Authentication and JWT management |
| project-service | 8002 | Project CRUD operations |
| frontend | 3000 | React SPA |
| postgres | 5432 | Database |
| redis | 6379 | Cache |

## API Endpoints

### Auth Service

- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/verify-token` - Verify JWT token

### Project Service

- `GET /api/projects` - List all projects
- `POST /api/projects` - Create a new project
- `GET /api/projects/:id` - Get project by ID
- `PATCH /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

## Default Test User

- Email: `admin@testgestion.com`
- Password: Any password with 6+ characters

## Development

### Environment Variables

See `.env.example` for all available environment variables.

### Running locally without Docker

1. Start PostgreSQL and Redis
2. Install dependencies: `npm install` in each service directory
3. Run services: `npm run start:dev` in each service directory