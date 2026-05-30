import { prisma } from "@/lib/prisma";

//findUnique serve pra buscar registros baseados colunas @unique ou @id
//sempre retorna um unico registro
export async function findUnique() {
  const user = await prisma.user.findUnique({
    where: {
      //email: "joao@example.com",

      //se tiver id composto, o prisma client gera essa prop com as keys que compoem o id pra buscar por um registro com essa combinação
      age_name: {
        age: 28,
        name: "João",
      },
    },
  });

  console.log({ user });
}
