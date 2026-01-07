"use client"
import UseCart from '@/lib/hooks/UseCart'
import { useRouter } from 'next/navigation';
import React from 'react'

const CartForm = () => {
  const cart = UseCart();
  const total = cart.cartItems.reduce(
    (acc, cartItem) => acc + Number(cartItem.item.price) * cartItem.quantity,
    0
  );
  const totalRounded = parseFloat(total.toFixed(2));
  
    const router = useRouter()
  
    const getOrders= async ()=> {
      try {
        const res = await fetch("/api/order",{
          method: 'POST',
          body: JSON.stringify({cartItems: cart.cartItems})

        });
        router.push("/")

        
      } catch (err) {
        console.log("[ORDER_ERROR_PODT]",err);   
      }

    }
  return (
    <div className="flex gap-20 py-16 px-10">
    <div className="w-2/3">
    <p className="font-bold">Order ​Cart</p>
      <hr />

      {cart.cartItems.length === 0 ? (
        <p className="flex hover:bg-gray-100 px-6 py-5 justify-center items-center">
          no cart
        </p>
      ) : (
        <div className="">
        hello
        </div>
      )}
    </div>

    <div className="w-1/3 max-lg:w-full flex flex-col gap-8 bg-gray-100 rounded-lg px-4 py-5">
      <p className="text-heading4-bold pb-4">
        Summary{" "}
        <span>{`(${cart.cartItems.length} ${
          cart.cartItems.length > 1 ? "items" : "item"
        })`}</span>
      </p>
      <div className="flex justify-between">
        <span>စုစုပေါင်း </span>
        <span>{totalRounded} ¥</span>
      </div>
      <button
        className="border rounded-lg text-body-bold bg-white py-3 w-full hover:bg-green-600 hover:text-white"
        
      >
        Proceed to Checkout
      </button>
    </div>
  </div>
  )
}

export default CartForm
