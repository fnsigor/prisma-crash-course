import { prisma } from "@/lib/prisma";

export async function findDistinct() {
  const user = await prisma.user.findMany({
    where: {
      name: "Ana Costa",
    },
    //serve pra filtrar linhas duplicadas em consultas
    //as keys passadas na array servem pra identificar combinações unicas
    //retorna apenas o primeiro registro encontrado pra cada combinação
    distinct: ["name", "age"],
  });

  console.log({ user });
}
