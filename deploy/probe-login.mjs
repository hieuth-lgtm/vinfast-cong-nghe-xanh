import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient({
  datasources: { db: { url: process.env.DATABASE_URL } },
});

const email = "admin@vinfastcongnghexanh.vn";
const password = process.env.ADMIN_PASSWORD || "Admin@123456";

console.log("DATABASE_URL=", process.env.DATABASE_URL);
console.log("AUTH_SECRET set=", Boolean(process.env.AUTH_SECRET));

const user = await prisma.user.findUnique({ where: { email } });
console.log("user=", user ? { id: user.id, email: user.email } : null);
if (user) {
  console.log("bcrypt=", await bcrypt.compare(password, user.passwordHash));
}
await prisma.$disconnect();
