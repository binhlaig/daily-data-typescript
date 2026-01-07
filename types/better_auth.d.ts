import { Role } from "@prisma/client";
import {DefaultSession } from "better-auth"

declare module "better-auth" {
  interface Session {
    user?: {
      role?: Role;
    } & DefaultSession["user"];
  }

  interface User {
    role?: Role;
  }
}