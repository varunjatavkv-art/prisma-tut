# prisma-tut

A small learning project for practising database operations with [Prisma ORM](https://www.prisma.io/docs) and PostgreSQL in Node.js.

## Tech stack

- Node.js (ES modules), 18.18 or later
- Prisma ORM 6 (`prisma`, `@prisma/client`)
- PostgreSQL
- `dotenv` for environment variables

`express` is listed as a dependency but is not used yet.

## Project structure

```
.
├── index.js            # Prisma Client queries (CRUD examples)
├── prisma.config.ts    # Prisma CLI configuration
├── prisma/
│   ├── schema.prisma   # Data model and datasource
│   └── migrations/     # SQL migration history
└── package.json
```

## Getting started

### Prerequisites

- Node.js 18.18 or later
- A running PostgreSQL server

### Setup

1. Clone the repository and install the dependencies:

   ```bash
   git clone https://github.com/varunjatavkv-art/prisma-tut.git
   cd prisma-tut
   npm install
   ```

2. Create a `.env` file in the project root with your connection string:

   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/DATABASE?schema=public"
   ```

3. Apply the migrations and generate Prisma Client:

   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

4. Run the script:

   ```bash
   node index.js
   ```

> **Warning:** `index.js` changes your data. Whichever query is uncommented runs against the database in `DATABASE_URL`. Check it before running, and use a development database.

## Data model

The schema has a single `User` model:

| Field       | Type       | Notes                                   |
| ----------- | ---------- | --------------------------------------- |
| `id`        | `Int`      | Primary key, auto-increment             |
| `email`     | `String`   | Required, unique                        |
| `name`      | `String?`  | Optional                                |
| `createdAt` | `DateTime` | Defaults to the current time            |
| `updatedAt` | `DateTime` | Updated automatically by Prisma Client  |

## Query examples

[`index.js`](index.js) contains one example for each operation below. To try one, uncomment it, comment out the others and run `node index.js`.

| Operation                  | Prisma Client method |
| -------------------------- | -------------------- |
| Create several users       | `createMany`         |
| Read all users             | `findMany`           |
| Read one user by id        | `findUnique`         |
| Filter users by name       | `findMany` + `where` |
| Update one user            | `update`             |
| Update all matching users  | `updateMany`         |
| Delete one user            | `delete`             |
| Delete all users           | `deleteMany`         |
| Delete all matching users  | `deleteMany` + `OR`  |

`update` and `delete` need a unique field (`id` or `email`) in `where`. `updateMany` and `deleteMany` accept any filter.

## Useful commands

| Command                              | Description                                   |
| ------------------------------------ | --------------------------------------------- |
| `npx prisma migrate dev --name NAME` | Create and apply a migration after schema changes |
| `npx prisma generate`                | Regenerate Prisma Client                      |
| `npx prisma studio`                  | Browse and edit data in the browser           |
| `npx prisma migrate reset`           | Drop all data and re-apply migrations         |
