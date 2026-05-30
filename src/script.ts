import { prisma } from "@/lib/prisma";
import { deleteUser } from "./examples/11-delete";

async function main() {
  //findBasic();
  await deleteUser();
}

main()
  .then(() => {
    console.log("server rodando");
  })
  .catch((e) => {
    console.error(e.message);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
