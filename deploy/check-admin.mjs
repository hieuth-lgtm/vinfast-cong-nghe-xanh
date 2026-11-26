import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const users = await prisma.user.findMany({
  select: { id: true, email: true, role: true, passwordHash: true },
});
console.log(
  "users:",
  users.map((u) => ({ id: u.id, email: u.email, role: u.role })),
);

const email = process.env.ADMIN_EMAIL || "admin@vinfastcongnghexanh.vn";
const password = process.env.ADMIN_PASSWORD || "VfCnx@2026!ChangeMe";
const user = users.find((u) => u.email === email);
if (!user) {
  console.log("MISSING_USER_FOR", email);
} else {
  const ok = await bcrypt.compare(password, user.passwordHash);
  console.log("password_match:", ok, "for", email);
}

await prisma.$disconnect();
