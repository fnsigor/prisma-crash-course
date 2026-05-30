import { prisma } from "@/lib/prisma";

//createMany cria multiplos registros
//nao retorna os registros, retorna a quantidade de registros criados
export async function createMany() {
  const user = await prisma.user.createMany({
    data: [
      {
        name: "João Silva",
        email: "joao@example.com",
        age: 28,
        isAdmin: false,
        role: "BASIC",
      },
      {
        name: "Maria Santos",
        email: "maria@example.com",
        age: 34,
        isAdmin: true,
        role: "ADMIN",
      },
      {
        name: "Pedro Oliveira",
        email: "pedro@example.com",
        age: 25,
        isAdmin: false,
        role: "BASIC",
      },
      {
        name: "Ana Costa",
        email: "ana@example.com",
        age: 31,
        isAdmin: false,
        role: "BASIC",
      },
      {
        name: "Carlos Ferreira",
        email: "carlos@example.com",
        age: 40,
        isAdmin: true,
        role: "ADMIN",
      },
    ],
  });

  console.log({ user });
}
