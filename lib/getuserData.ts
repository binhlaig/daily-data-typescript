"use server";

import { menu, User } from "@prisma/client";
import { auth } from "./auth";
import prisma from "./prisma";
import { headers } from "next/headers";

export async function getUsers(): Promise<User[]> {
  const session = await auth.api.getSession({ headers: headers() });
  const userRole = session?.user?.role;

  try {
    const users = await prisma.user.findMany({});

    return users;
  } catch (error) {
    console.error("Error fetching  users:", error);
    throw new Error("Error fetching  users");
  }
}

export async function getMenus(): Promise<menu[]> {
  const session = await auth.api.getSession({ headers: headers() });
  const userRole = session?.user?.role;

  try {
    const menus = await prisma.menu.findMany({});

    return menus;
  } catch (error) {
    console.error("Error fetching  menus:", error);
    throw new Error("Error fetching  menus");
  }
}


