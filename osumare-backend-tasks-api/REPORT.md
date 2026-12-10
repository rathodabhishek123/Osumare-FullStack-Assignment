# Approach and Algorithm Choices Report

## 1. Architecture & Code Organization
The API is structured into small, focused modules using Express.js:
- `server.js`: Initializes Express, parses JSON bodies, exposes `/auth/login`, mounts `/tasks`, and attaches error-handling middleware.
- `data/tasksStore.js`: Holds the in-memory array of tasks and an incrementing ID counter.
- `routes/tasks.js`: Handles validation, filtering, sorting, pagination, and CRUD operations.
- `middleware/auth.js`: Implements token signing/verification and role-based authorization.
- `middleware/errorHandler.js`: Catches unknown routes (`404`), malformed JSON (`400`), and unexpected errors (`500`).

## 2. In-Memory Storage Choice
Tasks are stored in a JavaScript array (`tasks`) with an auto-incrementing integer ID (`getNextId()`).
- **Why an array:** Since the assignment specifies in-memory storage without a database, an array makes filtering, sorting, and slicing for pagination straightforward with standard JavaScript methods (`filter`, `sort`, `slice`).
- **Trade-off:** Lookups by ID (`find` / `findIndex`) are $O(n)$, which is negligible for in-memory task lists. For larger datasets, a `Map` keyed by `id` would provide $O(1)$ lookups.

## 3. Filtering, Sorting, and Pagination Logic
In `GET /tasks`, operations are applied in a specific order so pagination metadata stays accurate:
1. **Copy & Filter:** Create a shallow copy `[...tasks]` and apply `status`, `priority`, and case-insensitive `search` filters first.
2. **Sort:** Sort the filtered list using a priority rank map (`low: 1`, `medium: 2`, `high: 3`) for priority sorting, numeric subtraction for `id`, and `localeCompare` for string/ISO date fields.
3. **Paginate:** Slice the sorted array using `startIndex = (page - 1) * limit` and return `total`, `page`, `limit`, and `totalPages`.

## 4. Authentication & Authorization
To protect write operations without adding heavy external dependencies, `middleware/auth.js` uses Node's built-in `crypto` module (`HMAC-SHA256`) to sign and verify Base64URL-encoded tokens with a 2-hour expiration timestamp:
- `GET /tasks` and `GET /tasks/:id` remain public for easy read access.
- `POST /tasks` and `PUT /tasks/:id` require a valid Bearer token (`authenticate`).
- `DELETE /tasks/:id` requires both authentication and the `admin` role (`authorizeAdmin`).
