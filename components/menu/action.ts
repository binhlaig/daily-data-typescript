'use server'

import prisma from "@/lib/prisma";

export async function getMenu(id: string) {
    try {
       const get=  await prisma.menu.findUnique(
            {
                where: {
                    id
                },
            }
        );
        return get;
        
    } catch (err) {
        console.log(err);  
    }

}