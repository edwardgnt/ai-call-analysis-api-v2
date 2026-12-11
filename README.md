
# AI Call Analysis API V2

A backend API for analyzing call transcripts and extracting actionable business insights using Node.js and TypeScript.

## Project Objectives

- Build a maintainable, strongly typed backend API.
- Implement structured call analysis and business insights.
- Integrate AI through interchangeable analysis providers.
- Apply practical backend engineering and architectural principles.
- Establish automated testing and CI/CD.

## Planned Technology Stack

- Node.js
- TypeScript
- Express
- PostgreSQL
- Drizzle ORM
- Zod
- Docker and Docker Compose
- Vitest
- Supertest
- Swagger/OpenAPI
- GitHub Actions

## Development Environment

- WSL2 Ubuntu
- Visual Studio Code
- NVM
- Docker Desktop
- npm

## Project Status

Currently under active development.

## Original Project

This project is a ground-up rebuild of the original
[AI Call Analysis API](https://github.com/edwardgnt/ai-call-analysis-api-node),
with an emphasis on architecture, maintainability, testing,
and production-ready backend engineering.


## Local Database Infrastructure

The application uses PostgreSQL 17, provisioned locally
through Docker Compose.

### Prerequisites

- Docker
- Docker Compose

### Environment Configuration

Copy the example environment file:

```bash
cp .env.example .env
```

Update `.env` with a local database password.
The `.env` file is excluded from version control.

### Start PostgreSQL

```bash
docker compose up -d
```

### Verify Database Health

```bash
docker compose ps
```

### Connect to PostgreSQL

```bash
docker compose exec postgres psql -h 127.0.0.1 -U call_analysis_user -d call_analysis -W
```

### Stop PostgreSQL

```bash
docker compose down
```

Database files are persisted using a Docker named volume.

**Warning:** Running `docker compose down -v` removes
the database volume and its stored data.

