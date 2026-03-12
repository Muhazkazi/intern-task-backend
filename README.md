# Intern Task Backend

This project implements the backend developer intern selection task using Node.js, Express, Sequelize, and MySQL.

## Tech Stack

- Node.js
- Express
- Sequelize ORM
- MySQL (`mysql2`)
- JWT authentication
- Zod for validation
- Vitest + Supertest for automated testing

## Implemented Endpoints

- `POST /auth/register`
- `POST /auth/login`
- `POST /projects`
- `GET /projects`
- `GET /projects/:id`
- `PUT /projects/:id`
- `DELETE /projects/:id`
- `POST /projects/:id/dpr`
- `GET /projects/:id/dpr`

## Notes About Schema Alignment

The original minimal data model was extended in a few places to match the API details in the task:

- `users.phone` was added because the registration endpoint requires `phone` input.
- `projects.budget` and `projects.location` were added because the create-project request requires them.
- `tasks` table was added so `GET /projects/:id` can return a full project with both tasks and DPRs, as requested in the specification.

## Project Structure

```text
src/
  config/
  controllers/
  middleware/
  models/
  routes/
  validators/
  app.js
  server.js
sql/
tests/
postman_collection.json
vitest.config.js
```

## Setup From Scratch

1. Install dependencies:

```bash
npm install
```

2. Create an environment file:

```bash
copy .env.example .env
```

3. Update `.env` with your MySQL credentials.

4. Create the MySQL database:

```sql
CREATE DATABASE intern_task;
```

5. Import the schema:

```bash
mysql -u root -p intern_task < sql/schema.sql
```

6. Start the server:

```bash
npm run dev
```

## API Base URL

All endpoints run on:

http://localhost:3000

The server will run on `http://localhost:3000`.

## Environment Variables

See `.env.example`.

- `PORT`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `DB_DIALECT`
- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `DB_STORAGE`

Use `DB_DIALECT=mysql` for normal development. The automated test suite uses SQLite in memory for isolated verification.

## Example Requests

Register:

```bash
curl -X POST http://localhost:3000/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Admin User\",\"email\":\"admin@example.com\",\"password\":\"password123\",\"phone\":\"9999999999\",\"role\":\"admin\"}"
```

Login:

```bash
curl -X POST http://localhost:3000/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"admin@example.com\",\"password\":\"password123\"}"
```

Create project:

```bash
curl -X POST http://localhost:3000/projects ^
  -H "Content-Type: application/json" ^
  -H "Authorization: Bearer <JWT_TOKEN>" ^
  -d "{\"name\":\"Site Expansion\",\"description\":\"Building a new storage wing.\",\"startDate\":\"2026-03-01\",\"endDate\":\"2026-04-15\",\"status\":\"active\",\"budget\":250000,\"location\":\"Chennai\"}"
```

Create DPR:

```bash
curl -X POST http://localhost:3000/projects/1/dpr ^
  -H "Content-Type: application/json" ^
  -H "Authorization: Bearer <JWT_TOKEN>" ^
  -d "{\"date\":\"2026-03-05\",\"work_description\":\"Completed foundation marking and received materials.\",\"weather\":\"Sunny\",\"worker_count\":12}"
```

## Submission Files

- SQL schema: `sql/schema.sql`
- Environment example: `.env.example`
- Postman collection: `postman_collection.json`

## Testing

Run:

```bash
npm test
```

The tests cover:

- registration and login
- project CRUD operations
- role restrictions
- project details with tasks and DPRs
- DPR creation and filtering

