"use server";

import { signOut } from "@/auth";

export async function logoutAction() {
  "use server";
  await signOut({ redirectTo: "/admin/login" });
}
