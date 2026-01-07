'use server'
import prisma from "@/lib/prisma";
import { menuAccountSchema } from "@/lib/zod-vaildations";
import { writeFileSync } from "fs";
import { redirect } from "next/navigation";

type UpdateUserArge = {
  formData: FormData;
  userId: string;
};
export async function CreateMenu({ formData, userId }: UpdateUserArge) {
  const values = Object.fromEntries(formData.entries());
  const { barcode, productname, description, producttype, price, image } =
    menuAccountSchema.parse(values);

  let img: string | undefined;
  if (image) {
    const bytes = await image.arrayBuffer();
    const buffer = Buffer.from(bytes);
    img = `/Users/apple/Desktop/real_proj/daily_using_ty/public/img/${image.name}`;
    writeFileSync(img, buffer);
  } else {
    img = undefined;
  }
  await prisma.menu.create({
    data: {
      userId,
      barcode,
      productname,
      description,
      producttype,
      price,
      img: `/img/${image?.name}`,
    },
  });
  redirect("/")
}

