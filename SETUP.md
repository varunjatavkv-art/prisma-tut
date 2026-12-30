# Project Setup Steps (Prisma + PostgreSQL)

Is project ko shuru se banane ke steps. Ye git history aur project files se reconstruct kiye gaye hain, isliye exact commands ya unke flags thode alag ho sakte hain.

Versions: Node.js 22.22.0, npm 10.9.4, Prisma 6.19.3

## 1. Repository banana aur clone karna

GitHub par `prisma-tut` repo banaya (`README.md` aur Node wala `.gitignore` ke saath), phir clone kiya:

```bash
git clone https://github.com/varunjatavkv-art/prisma-tut.git
cd prisma-tut
```

## 2. Node project initialize karna

```bash
npm init -y
```

## 3. Packages install karna

```bash
npm install prisma@6 --save-dev
npm install @prisma/client@6 express
```

`@6` isliye, taaki naya major version install na ho jaye. `express` abhi code mein use nahi hua hai.

## 4. Prisma initialize karna

```bash
npx prisma init
```

Isse ye cheezein banti hain:

- `prisma/schema.prisma`
- `prisma.config.ts`
- `.env`
- `.gitignore` mein `/generated/prisma` ki entry

## 5. Database URL set karna

`.env` file mein:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/DATABASE?schema=public"
```

`.env` mein password hota hai, isliye ise commit nahi karna.

## 6. dotenv install karna

```bash
npm install dotenv
```

`.env` apne aap load nahi hoti, isliye `prisma.config.ts` aur `index.js` dono mein ye line chahiye:

```js
import "dotenv/config";
```

## 7. `package.json` mein ES modules enable karna

```json
"type": "module"
```

Iske bina `.js` file mein `import` syntax ko CommonJS maana jata hai.

## 8. Schema update karna

`prisma/schema.prisma` mein teen badlav kiye:

1. Generator `prisma-client` se `prisma-client-js` kiya aur `output` line hata di.
2. Database provider `mysql` se `postgresql` kiya.
3. `User` model add kiya.

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @default(now()) @updatedAt
}
```

## 9. Migration chalana

```bash
npx prisma migrate dev --name user_table
```

Isse `prisma/migrations/` mein SQL file banti hai aur database mein `User` table create hoti hai.

## 10. Prisma Client generate karna

```bash
npx prisma generate
```

Schema badalne ke baad ye dobara chalana hai.

## 11. `index.js` banana aur chalana

```js
import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prismaClient = new PrismaClient();

const main = async () => {
  const users = await prismaClient.user.findMany();
  console.log(users);
};

main()
  .catch((e) => console.log(e))
  .finally(async () => await prismaClient.$disconnect());
```

```bash
node index.js
```
