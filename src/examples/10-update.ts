import { prisma } from "@/lib/prisma";

//update atualiza o primeiro registro encontrado.
//updateMany atualiza todos os registros econtrados e retorna o count das linhas afetadas
export async function update() {
  const user = await prisma.user.update({
    //query que busca o dado a ser atualizado

    //em atualizações de um unico registro, o where deve conter um campo unique
    where: {
      id: "1b5ea439-c579-4fb0-8b34-6459c4c8c4b3",
    },
    //dado que vai atualizar
    data: {
      //np update, props numericas podem ser atualizadas com operadores matematicos
      age: {
        increment: 1,
      },
      //da pra fazer as operações de crud nas entidades aninhadas
      userPreferences: {
        //criar uma entidade com esses valores
        create: {
          emailUpdates: true,
        },

        //vincula uma entidade ja existente de userPreferences a entidade user que esta sendo atualizada
        connect: {
          id: "id de alguma userPreferences",
        },

        //disconnect faz o contrario, desfaz a realçao. jaque é um relacionamento 1:1, pode passar true ao indes do id da entidade de userPreferences
        disconnect: true,
      },
    },

    include: {
      favoritePosts: true,
      userPreferences: true,
    },
  });

  console.log({ user });
}
