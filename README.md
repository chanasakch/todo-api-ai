# todo-api-ai

AI‑generated Todo List REST API using **Node.js**, **Express**, **TypeScript**, and **Zod** — **in‑memory storage only** (no DB).

This project is produced with AI assistance per the assignment’s Plan B rules.

---

## Setup steps

**Requirements**
- Node.js 18+ (recommended)

**Install & run**
```bash
npm install
npm run dev            # development (ts-node-dev)
# or
npm run build && npm start   # production build
```
- Server URL: `http://localhost:3000`
- Change port: `PORT=4000 npm start`

---

## API overview

- `POST /todos` — create a todo (**201 Created**)
- `GET /todos` — list todos (**200 OK**), supports:
  - `?completed=true|false`
  - `?q=<keyword>` (case‑insensitive match in `title`)
- `GET /todos/:id` — get one (**200 OK** | **404 Not Found** | **400 Bad Request** for bad id)
- `PATCH /todos/:id` — partial update (**200 OK** | **400 Bad Request** | **404 Not Found**)
- `DELETE /todos/:id` — delete (**204 No Content** | **404 Not Found** | **400 Bad Request**)

**Validation rules (Zod)**
- `POST /todos`: `title` = non‑empty string
- `PATCH /todos/:id`: one or both of
  - `title` = non‑empty string
  - `completed` = boolean
- `:id` must be an integer (otherwise **400**)

**Data model**
```json
{
  "id": 1,
  "title": "Buy milk",
  "completed": false,
  "createdAt": "ISOString",
  "updatedAt": "ISOString"
}
```

---

## Example API calls (curl)

> Timestamps vary by runtime.

### 1) Health
```bash
curl -s http://localhost:3000/
# -> { "ok": true, "service": "todo-api-ai" }
```

### 2) Create
```bash
curl -s -X POST http://localhost:3000/todos   -H "Content-Type: application/json"   -d '{"title":"Buy milk"}'
```

### 3) List (all)
```bash
curl -s http://localhost:3000/todos
```

### 4) List (filters)
```bash
curl -s "http://localhost:3000/todos?completed=false"
curl -s "http://localhost:3000/todos?q=milk"
```

### 5) Get by id
```bash
curl -s http://localhost:3000/todos/1
```

### 6) Update (partial)
```bash
curl -s -X PATCH http://localhost:3000/todos/1   -H "Content-Type: application/json"   -d '{"completed": true}'

curl -s -X PATCH http://localhost:3000/todos/1   -H "Content-Type: application/json"   -d '{"title":"Buy milk & bread"}'
```

### 7) Delete
```bash
curl -i -X DELETE http://localhost:3000/todos/1
# -> HTTP/1.1 204 No Content (no body)
```

**Common error cases**
```bash
# bad id
curl -s -i http://localhost:3000/todos/abc         # 400 Bad Request

# not found
curl -s -i http://localhost:3000/todos/99999       # 404 Not Found

# invalid payload
curl -s -i -X POST http://localhost:3000/todos   -H "Content-Type: application/json" -d '{"title":""}'   # 400
```

---

## Verifying assignment compliance (Plan B)
- ✅ AI‑generated implementation (this repo is `todo-api-ai`)
- ✅ `PROMPTS.md` included (record of prompts/instructions to AI)
- ✅ In‑memory only (no database or file persistence)
- ✅ CRUD endpoints + filters, proper status codes, consistent JSON errors
- ✅ README contains setup steps & example API calls

