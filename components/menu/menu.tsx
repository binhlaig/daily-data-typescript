"use client"

import { menu } from '@prisma/client';
import { MinusCircle, PlusCircle } from 'lucide-react';
import Image from 'next/image'
import React, { useState } from 'react'
import { Button } from '../ui/button';

const Menu = (item: menu) => {

  const [quantity, setQuantity] = useState<number>(1);
  return (
    <div className='flex justify-center items-start gap-16 py-10 px-5 max-md:flex-col max-md:items-center'>
      <div className='flex flex-col gap-3 max-w-[500px]'>
        <Image alt='' src={item.img || "/noimage.jpeg"} width={300} height={300} />
      </div>

      <div className="max-w-[400px] flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <p className="font-bold text-2xl">
            title
          </p>
        </div>

        <div className="flex gap-2">
          <p className="text-base">Category :</p>
          <p className="font-bold">{item.productname}</p>
        </div>
        <div>
          <p className="text-base ">Price:</p>
          <p className="font-bold">{item.price} ¥ </p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-sm ">Description :</p>
          <p className="text-sm ">{item.description}</p>
        </div>

        <div className="flex gap-2">
          <p>Sizes :</p>
          <div className="flex gap-2">
            no
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-ms ">Qiantity</p>
          <div className="flex gap-4 items-center">
            <MinusCircle
              className="hover:text-red-600 cursor-pointer"
              onClick={() => quantity > 1 && setQuantity(quantity - 1)}
            />
            <p className=" ">{quantity}</p>
            <PlusCircle
              className="hover:text-red-600 cursor-pointer"
              onClick={() => setQuantity(quantity + 1)}
            />
          </div>
        </div>

        <Button >
          Add to Cart
        </Button>
      </div>
    </div>
  )
}

export default Menu
