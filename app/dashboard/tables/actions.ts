import prisma from "@/lib/prisma";
import { MenuSchema } from "@/lib/zod-vaildations";
import { getRandomValues } from "crypto";
import { redirect } from "next/navigation";
import { object } from "zod";


type UpdateUserArge = {
    formData: FormData;
    menuId: string;
  };

export async function CreateTable({ formData,menuId }: UpdateUserArge) {
    const values = Object.fromEntries(formData.entries());
    const { tablename, image } = MenuSchema.parse(values);
    let img: string | undefined;
    if (image) {
        const bytes = await image.arrayBuffer();
        const buffer = Buffer.from(bytes);
        img = `/Users/apple/Desktop/real_proj/daily_using_ty/public/img/${image.name}`;
    } else {
        img = undefined
    }
    try {
        await prisma.tables.create({
            data: {
                tablename,
                img: `/img/${image?.name}`,
                menuId
            }
        });
        redirect("/")

    } catch (error) {
        console.log(error);
    }
}