# PROMPTS.md

Record of the **AI prompts and instructions** used to create and refine the _Plan B_ project: **todo-api-ai**  
(Stack: Node.js + Express + TypeScript + Zod, in-memory storage only)

> Note for reviewers: This project was intentionally generated and iterated with AI assistance, per the Plan B rules.

---

## 1) Design Prompt
> Build a clean Todo List REST API using Node.js, Express, and **TypeScript**. Use **in-memory storage only** (no database or files). Add **Zod** for validation and a simple global error handler. Provide endpoints:  
> - `POST /todos`, `GET /todos`, `GET /todos/:id`, `PATCH /todos/:id`, `DELETE /todos/:id`  
> Include `createdAt`/`updatedAt` timestamps, proper HTTP status codes, and a small, readable structure. Write a README with setup steps and example API calls.

## 2) Project Scaffolding Prompt
> Generate a TypeScript project named `todo-api-ai` with:
> - `src/` containing: `index.ts` (server bootstrap), `app.ts` (Express app), `routes/todos.ts`, `controllers/todos.controller.ts`, `services/todos.service.ts`, `schemas/todo.schema.ts`, `utils/validate.ts`, `middlewares/error.ts`, and `types/todo.ts`.
> - `package.json` scripts: `dev` (ts-node-dev), `build` (tsc), `start` (node dist).
> - `tsconfig.json` targeting modern Node.
> Also add `.gitignore` and minimal dependencies (`express`, `zod`, `cors`, `morgan`) plus types/dev tools.

## 3) Validation & Routes Prompt
> Add **Zod** schemas and lightweight middleware to validate:
> - **Body (POST)**: `title` is a non-empty string → else 400 with JSON error message.
> - **Body (PATCH)**: either/both `title` (non-empty string) and `completed` (boolean). If no fields provided → 400.
> - **Params**: `:id` must be digits → else 400 with `{ error: 'Invalid "id".' }`.
> - **Query (GET /todos)**: support `completed=true|false` and optional `q` for case-insensitive match in `title`.
> Wire routes:
> - `POST /todos` → create
> - `GET /todos` → list (with optional filters)
> - `GET /todos/:id` → get by id
> - `PATCH /todos/:id` → partial update
> - `DELETE /todos/:id` → delete

## 4) Controller & Service Prompt
> Implement a tiny in-memory store (`array` + incremental integer IDs). Each todo has: `id`, `title`, `completed`, `createdAt`, `updatedAt`.  
> - `createTodo(title)` → sets `completed=false` and timestamps to now (ISO).  
> - `listTodos({ completed?, q? })` → optional boolean filter and substring search (case-insensitive).  
> - `getTodo(id)` → returns one or null.  
> - `updateTodo(id, patch)` → updates provided fields and `updatedAt`.  
> - `deleteTodo(id)` → returns boolean success.  
> In controllers, return status codes: 201 on create; 200 on read/update; 204 on delete; 404 when not found; 400 for bad id.

## 5) Error Handling Prompt
> Add a `notFound` middleware returning `{ error: 'Not found.' }` with 404 for unknown routes.  
> Add a final `errorHandler` that logs errors (console) and responds `{ error: 'Internal Server Error' }` with 500.

## 6) Documentation Prompt
> Write a concise `README.md` that includes: setup steps (install, dev/prod run, port override), API overview (endpoints, validation, model shape), and example curl commands. Keep it short and accurate.

## 7) Postman/Testing Prompt (Optional)
> Provide a Postman Collection that hits: health, create (201), invalid create (400), list, list with filters, get by id, bad id (400), patch title, patch completed, invalid patch (string), empty patch (400), filter by q, delete (204), get deleted (404), not-found route (404), invalid query (400).

---

## Manual Edits Log (if any)
> If you make manual changes, document them here (what/why):
- _None at initial generation._

---

## How to Reproduce
1. Create the project scaffold and files according to the prompts above.
2. Install dependencies and run in dev mode: `npm install && npm run dev`.
3. Exercise the endpoints using the README’s curl examples or the Postman Collection.
