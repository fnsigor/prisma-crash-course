import { prisma } from "@/lib/prisma";

export async function createUsersAndUserPreferences() {
  await prisma.user.deleteMany();
  const user = await prisma.user.create({
    data: {
      name: "Iguinho",
      age: 23,
      //cria entidade userPreferences junto da criação da entidade user
      userPreferences: {
        create: {
          emailUpdates: true,
        },
      },
    },
    // retorna a entidade userPreferences na promisse de create
    // include: {
    //   userPreferences: true,
    // },

    //seleciona o que vai retornar na promisse de create
    select: {
      name: true,
      id: true,

      //com true, posso selecionar todos os items das entidades aninhadas
      userPreferences: true,

      //posso ser mais especifico e selecionar o que quero que retorne
      // userPreferences: {
      //   select: {
      //     emailUpdates: true,
      //   },
      // },
    },
  });

  console.log({ user });
}
