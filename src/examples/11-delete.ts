import { prisma } from "@/lib/prisma";

export async function deleteUser() {
  const user = await prisma.user.delete({
    //pra deletar um unico registro tem que usar um campo unique
    //se o user nao for encontrado dispara erro
    where: {
      id: "sas",
    },
  });
  const users = await prisma.user.deleteMany({
    where: {
      email: {
        contains: "ana",
      },
    },
  });

  //deleteMany sem parametros apaga todos os registros da tabela
  prisma.user.deleteMany();

  console.log({ users });
}
