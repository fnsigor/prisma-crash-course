import { prisma } from "@/lib/prisma";

export async function findOperators() {
  const user = await prisma.user.findMany({
    where: {
      //AND maioria das vezes vai ser usado cajo queira fazer uma querie num campo varias vezes
      //todos os registos cujo email começa com ana e contem 4
      // AND: [
      //   {
      //     email: {
      //       startsWith: "ana",
      //     },
      //   },
      //   {
      //     email: {
      //       contains: "4",
      //     },
      //   },
      // ],

      //registros cujo email começam com ana ou tem idad menor que 24
      // OR: [
      //   {
      //     email: {
      //       startsWith: "ana",
      //     },
      //   },
      //   {
      //     age: {
      //       lt: 24,
      //     },
      //   },
      // ],

      //negação da querie
      //traz todos os registros cujo email NÃO começa com ana
      NOT: [
        {
          email: {
            startsWith: "ana",
          },
        },
      ],
    },
  });

  console.log({ user });
}
