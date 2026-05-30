import { prisma } from "@/lib/prisma";

export async function findPaginationOrderBy() {
  const user = await prisma.user.findMany({
    where: {
      name: "Ana Costa",
    },
    take: 2, //limit
    skip: 2, //offset

    orderBy: {
      age: "desc",
    },
  });

  console.log({ user });
}
