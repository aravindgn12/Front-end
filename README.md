![Book Management · Catalog entry   /   Keyword search   /   Stored procedures](docs/header.svg)

![Angular](https://img.shields.io/badge/Angular-1354a8?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-076880?style=flat-square) ![Express](https://img.shields.io/badge/Express-623bac?style=flat-square) ![MySQL](https://img.shields.io/badge/MySQL-1354a8?style=flat-square)

# Book Catalog Manager

Enter a book once, then find it by title, author, publisher or publication date. The Express API calls two MySQL procedures. One saves the main record and its subject details in a single transaction. The other joins both tables for keyword search.

[Run locally](#run-locally) · [HTTP examples](#http-examples) · [Database schema](database/schema.sql) · [API tests](backend/server.test.js)

![Angular catalog entry form with synthetic example values](docs/preview.png)

## Architecture

```mermaid
flowchart LR
  A[Angular forms] -->|/api| B[Express]
  B -->|POST save| C[InsertBookInformation]
  B -->|GET search| D[SearchBooksByKeyword]
  C --> E[(BookMaster)]
  C --> F[(BookDetails)]
  D --> E
  D --> F
```

## Run locally

Use MySQL 8, npm and Node.js. Angular 15 was released for older versions of Node. Use Node 18.20 in an isolated development environment for the legacy UI and Node 22 for the API. Plan an Angular upgrade before public hosting.

1. Initialize an empty `library` database from the repository root. The schema creates tables and stored procedures. Apply it only once.

   ```bash
   mysql -u root -p -e 'CREATE DATABASE library CHARACTER SET utf8mb4'
   mysql -u root -p library < database/schema.sql
   ```

2. Provision a local MySQL user named `catalog` with `EXECUTE` access to the two routines. Start the API in Bash with the password for that user.

   ```bash
   cd backend
   npm ci
   npm test
   export DB_USER=catalog
   read -rsp "MySQL password: " DB_PASSWORD && echo
   export DB_PASSWORD
   npm start
   ```

3. In another terminal run `cd frontend && npm ci && npm start`. Open [localhost:4200](http://localhost:4200). Use **Add a book**, save a sample and search for the author's name.

<details>
<summary>Configuration and boundaries</summary>

| Variable | Default |
| --- | --- |
| `DB_HOST` / `DB_PORT` | `127.0.0.1` / `3306` |
| `DB_NAME` | `library` |
| `DB_USER` / `DB_PASSWORD` | Required |
| `PORT` | `3100` |
| `CLIENT_ORIGIN` | `http://localhost:4200` |

The API listens on loopback. The Angular development server forwards `/api` using [proxy.conf.json](frontend/proxy.conf.json). Update its target if the API port changes. A static build needs an equivalent same-origin reverse proxy. This local example has no authentication, lending, deletion or inventory tracking.

</details>

## HTTP examples

```bash
api=http://127.0.0.1:3100/api/bookmaster
curl -fsS -X POST "$api/save" -H 'Content-Type: application/json' -d '{
  "author_name":"A. Example","book_name":"Sea & Sky","publisher_name":"Blue Press",
  "publish_date":"2024-02-29","subject_category":"Art",
  "subject_subcategory":"Painting","binding_type":"Paperback"
}'
curl -fsSG "$api/search" --data-urlencode "search_keyword=Sea & Sky"
```

The save route returns `{"message":"Book information saved successfully"}`. All seven fields are required. Binding must be `Hard Cover` or `Paperback`. Search returns `{"books":[]}` if no rows match. MySQL `LIKE` treats `%` and `_` as wildcards. Validation failures return HTTP 400. Database errors return HTTP 500 without SQL details.

## Verification

Run `npm test` in `backend` for HTTP tests with a simulated database. Run `npm run build` in `frontend` to compile Angular. The [CI workflow](.github/workflows/verify.yml) also exercises insert and search against MySQL 8.

<details>
<summary>Where the code came from</summary>

The import keeps every original commit as a merge parent. Run `git log --graph --oneline` to inspect the lineage.

| Source | Original revision | Destination |
| --- | --- | --- |
| [Front-end](https://github.com/aravindgn12/Front-end/commit/ceaa72d) | `master` · `ceaa72d` | [frontend](frontend/) |
| [Front-end](https://github.com/aravindgn12/Front-end/commit/e857827) | `main` · `e857827` | [Original README](docs/original-frontend/README.md) |
| [Backend](https://github.com/aravindgn12/Backend/commit/693e9ef) | `master` · `693e9ef` | [backend](backend/) |
| [Database](https://github.com/aravindgn12/Database/commit/699b59c) | `main` · `699b59c` | [schema](database/schema.sql) |

When accepting the import, choose **Create a merge commit** to retain the ancestry. Squashing or rebasing the import would lose the original parent links.

</details>
