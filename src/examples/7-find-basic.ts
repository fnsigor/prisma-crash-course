import { prisma } from "@/lib/prisma";

export async function findBasic() {
  const user = await prisma.user.findMany({
    where: {
      name: {
        // equals: "Ana Costa", igual a
        //not: "Ana Costa",  diferente de
        //in: ["Ana Costa", "Silva"],
        //notIn: ["Ana Costa", "Silva"],
      },

      age: {
        //lt: 28,
      },

      email: {
        contains: "ana", //pra encontarr keys cujo valor contem a string informada

        //startsWith: "ana",

        //endsWith: ".com",
      },
    },
  });

  console.log({ user });
}
