import { prisma } from "@/lib/prisma";

export async function findRelationship() {
  const user = await prisma.user.findMany({
    where: {
      writtenPosts: {
        //verifica se todos os writtenPosts fazer match com a query
        //se nao tiver nenhum writtenPosts, retorna todos os users, como o evert do javascirpt faz
        // every: {
        //   title: "teste",
        // },

        //se nao tiver nenhum writtenPosts, retorna todos os users
        //verifica se nenhum dos writtenPosts fazer match com a query
        // none: {
        //   title: "teste",
        // },

        //se nao tiver nenhum writtenPosts, retorna array vazia, pois nao tem nada cadastro
        //verifica se algum dos writtenPosts fazer match com a query
        some: {
          title: {
            endsWith: "teste",
          },
        },
      },
    },
  });

  const posts = await prisma.post.findMany({
    where: {
      author: {
        //buscando pela entidade pai a partir da entidade filha desbloqueia esse is e isNot
        is: {
          age: 48,
        },

        isNot: {
          age: 57,
        },
      },
    },
  });

  console.log({ posts });
}
