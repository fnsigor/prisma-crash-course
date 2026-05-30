import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client";

const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaPg({ connectionString });
//com a opçao d elog da pra visualizar todas as queries, erros e etc
const prisma = new PrismaClient({ adapter, log: ["query"] });

export { prisma };
