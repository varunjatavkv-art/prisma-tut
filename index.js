import "dotenv/config";

import { PrismaClient } from "@prisma/client";

const prismaClient = new PrismaClient();

const main = async () => {
  // Creating data
  // const newUsers = await prismaClient.user.createMany({
  //   data: [
  //     {
  //       name: "Alice",
  //       email: "alice@gmail.com",
  //     },
  //     {
  //       name: "Bob",
  //       email: "bob@gmail.com",
  //     },
  //   ],
  // });
  // console.log(newUsers);
  // Reading data
  const users = await prismaClient.user.findMany();
  console.log(users);
};

main()
  .catch((e) => console.log(e))
  .finally(async () => await prismaClient.$disconnect());
