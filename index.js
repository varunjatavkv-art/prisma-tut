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
  // const users = await prismaClient.user.findMany();
  // console.log(users);
  // Get single user by id
  // const users = await prismaClient.user.findUnique({
  //   where: { id: 1 },
  // });
  // console.log(users);
  // Get users with filtering
  // const users = await prismaClient.user.findMany({
  //   where: { name: "varun" },
  // });
  // console.log(users);

  // update user
  const updatedUser = await prismaClient.user.update({
    where: { id: 5 },
    data: { name: "BobTheBuilder" },
  });
  console.log(updatedUser);
};

main()
  .catch((e) => console.log(e))
  .finally(async () => await prismaClient.$disconnect());
