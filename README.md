# Todo App (Spring Boot + Angular + PostgreSQL)

This repository contains a full-stack Todo app: a Spring Boot backend, an Angular frontend, and a PostgreSQL database. The project includes Dockerfiles and a `docker-compose.yml` for local development.

Prerequisites

- Docker & Docker Compose (for easiest run)
- Java 17 and Maven (optional if you prefer building backend locally)
- Node.js & npm (optional for running frontend locally)

Quick start (using Docker Compose)

1. Ensure Docker is running.
2. From repository root run:

```powershell
docker-compose up --build
```

This starts PostgreSQL and the backend. The Angular frontend can be run separately with `npm install` and `npm start` from the `frontend` folder.

Build backend locally (optional)

```powershell
cd backend
mvn package -DskipTests
java -jar target/todo-backend-0.0.1-SNAPSHOT.jar
```

Run frontend locally (optional)

```powershell
cd frontend
npm install
npm start
```

Notes

- Backend expects DB credentials from environment variables (`DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`). These are wired in `docker-compose.yml`.
- If Maven or Node isn't installed, use Docker Compose which contains everything needed.
