import { prisma } from "@/lib/prisma";

//findFirst serve pra buscar o primeiro registro que faz match com uma query
//sempre retorna um unico registro

//findMany retornar todos os registros que batem na query
//sempre retorna uma lista
export async function findFirstAndMany() {
  // const user = await prisma.user.findFirst({
  //   where: {
  //     email: "maria@example.com",
  //   },
  // });

  const user = await prisma.user.findMany({
    where: {
      email: "maria@example.com",
    },
  });

  console.log({ user });
}
