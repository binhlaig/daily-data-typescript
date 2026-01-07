"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import React, { useState } from "react";
import { Input } from "../ui/input";
import { Key, LoaderCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { ToastAction } from "../ui/toast";
import { Textarea } from "../ui/textarea";
import { IoMdPhotos } from "react-icons/io";
import { menuAccountSchema, menuAccountValues } from "@/lib/zod-vaildations";
import { CreateMenu } from "@/app/dashboard/menus/action";
import Image from "next/image";
import { Linden_Hill } from "next/font/google";
import Link from "next/link";


type Props = {
  userId: string;
};

const Menu_form = ({ userId }: Props) => {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<menuAccountValues>({
    resolver: zodResolver(menuAccountSchema),
  });
  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = form;

  // 2. Define a submit handler.
  async function onSubmit(values: menuAccountValues) {
    setIsLoading(true);
    const formData = new FormData();
    Object.entries(values).forEach(([Key, value]) => {
      if (value) {
        formData.append(Key, value);
      }
    });
    try {
      await CreateMenu({ formData, userId });
      setIsLoading(false);
      toast({
        title: "Menu Crested",
        description: "Menus has been created sucessfully",

      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Uh oh! Something went wrong.",
        description: "There was a problem with your request.",
        action: (
          <ToastAction altText="Try again">console.error(error);</ToastAction>
        ),
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className=" border-b border-gray-900/2 pb-12">
          <h2 className="text-base/7 font-semibold text-gray-900">Profile</h2>
          <p className="mt-1 text-sm/6 text-gray-600">
            This information will be displayed publicly so be careful what you
            share.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-3">
            <FormField
              control={form.control}
              name="barcode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="block text-sm/6 font-medium text-gray-900">
                    Bar Code
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="block min-w-0 grow py-1.5 pl-1 pr-3 text-base text-gray-900 placeholder:text-gray-400 focus:outline focus:outline-0 sm:text-sm/6"
                      placeholder="menu code ကို ထည်ပါ။"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div>
              <FormField
                control={form.control}
                name="productname"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ထုတ်ကုန် အမည်</FormLabel>
                    <FormControl>
                      <Input
                        className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                        placeholder="Product Name ကို ထည်ပါ။"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
            <div className="sm:col-span-4">
              <FormField
                control={form.control}
                name="producttype"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ထုတ်ကုန် အမျိုးအစား</FormLabel>
                    <FormControl>
                      <Input placeholder="Product Type ကို ထည်ပါ။" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
            <div className="sm:col-span-4">
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price</FormLabel>
                    <FormControl>
                      <Input placeholder="Price" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          <div className="col-span-full">
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={3}
                      className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                      placeholder="Description ကို ထည်ပါ။"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="col-span-full">
            <FormField
              control={form.control}
              name="image"
              render={({ field: { value, ...fileValues } }) => (
                <FormItem>
                  <FormLabel className="block text-sm/6 font-medium text-gray-900">
                    Cover Photo
                  </FormLabel>
                  <FormControl>
                    <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                      <div className="text-center">

                        {value ? (

                          <Image
                            src={URL.createObjectURL(value)}
                            alt="menu image"
                            width={100}
                            height={100}
                          />
                        ) : (
                          <IoMdPhotos className="mx-auto h-12 w-12 text-gray-400" />
                        )}

                        <div className="mt-4 flex text-sm/6 text-gray-600">
                          <FormLabel
                            htmlFor="file-upload"
                            className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500"
                          >
                            <span>Upload a file</span>
                            <Input
                              {...fileValues}
                              id="file-upload"
                              type="file"
                              accept="imahe/*"
                              className="sr-only"
                              onChange={(e) => {
                                const files = e.target.files?.[0];
                                fileValues.onChange(files);
                              }}
                            />
                          </FormLabel>
                          <p className="pl-1">or drag and drop</p>
                        </div>

                        <p className="text-xs/5 text-gray-600">
                          PNG, JPG, GIF up to 10MB
                        </p>
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <div className="flex gap-5">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <LoaderCircle size={20} className="animate-spin" /> &nbsp;
                Loading...
              </>
            ) : (
              "Create Menu"
            )}
          </Button>


          <Link href="/dashboard/menus/table">
            <Button variant="outline" type="button">Go to Table menu</Button>
          </Link>

        </div>

      </form>
    </Form>
  );
};

export default Menu_form;
