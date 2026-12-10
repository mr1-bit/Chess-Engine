# Chess Engine

## Run with Docker

Prerequisite: Docker Desktop with Docker Compose.

1. Copy `.env.example` to `.env` and set your own database passwords and JWT
   secret before exposing the app beyond your computer.
2. From the repository root, run:

   ```powershell
   Copy-Item .env.example .env
   docker compose up --build
   ```

3. Open the frontend at <http://localhost:5173>. The API is available at
   <http://localhost:3001>.

The database is persisted in the `mysql_data` Docker volume. Stop the services
with `docker compose down`; this keeps your data. To delete the database too,
run `docker compose down -v`.

The frontend runs using Vite's development server. The published ports are
bound to localhost for local development.
