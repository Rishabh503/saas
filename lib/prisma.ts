import { PrismaClient } from "@/app/generated/prisma"

const prismaClient=()=>{
    return new PrismaClient()
}
const globalForPrisma=gloabalThis as unknown as {prisma :PrismaClient | undefined };

export const prisma=globalForPrisma.prisma?? prismaClient();


if (process.env.NODE_ENV!=='production') globalForPrisma.prisma=prisma