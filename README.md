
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


## Database Integration

The application uses Drizzle ORM with the node-postgres
driver for type-safe PostgreSQL access.

### Database Architecture

- Zod for environment configuration validation.
- Native Node.js environment file loading.
- node-postgres for connection pooling.
- Drizzle ORM for database access and schema definitions.
- Drizzle Kit for generating SQL migrations.

### Database Commands

Verify database connectivity:

```bash
npm run db:check
```

Generate a named migration after modifying the schema:

```bash
npm run db:generate -- --name=describe_change
```

Apply pending migrations:

```bash
npm run db:migrate
```

Generated migration files and metadata are tracked in
version control under the `drizzle/` directory.

### Migration Implementation

Migration generation uses Drizzle Kit.

Migration execution uses the Drizzle ORM programmatic
migrator through `src/scripts/migrate.ts`.

This approach was selected after Drizzle Kit 0.31.11
returned exit code 1 without exposing the underlying
migration error.

The exact cause remains undetermined.

The programmatic approach reuses validated configuration,
the PostgreSQL connection pool, and the Drizzle client.

Successful migration execution and repeat execution
without duplicate migrations have been verified.

### Dependency Security

During database integration, npm audit reported four
moderate findings associated with a transitive esbuild
dependency introduced by Drizzle Kit.

The production dependency audit reported zero known
vulnerabilities at the time of review.

The affected esbuild development server is not part of
the intended application workflow.

A forced audit fix was avoided because it proposed
a breaking downgrade of Drizzle Kit.

This is a temporary risk acceptance decision.
The findings should be reassessed during future
dependency maintenance.


