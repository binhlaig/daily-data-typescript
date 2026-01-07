"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { cn } from "@/lib/utils";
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
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { MenuSchema, menuValues } from "@/lib/zod-vaildations";
import DialogWrapper from "@/components/common/DailogWrapper";
import { FaRegPlusSquare } from "react-icons/fa";
import { LoaderCircle } from "lucide-react";
import { Input } from "../ui/input";
import Image from "next/image";
import { IoMdPhotos } from "react-icons/io";

const TableAddForm = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const router = useRouter();

    const form = useForm<menuValues>({
        resolver: zodResolver(MenuSchema)
    });

    const {
        handleSubmit,
        formState: { isSubmitting },
    } = form;

    async function onSubmit(values: menuValues) {
        setIsLoading(true)
        console.log(values);
    }

    return (
        <DialogWrapper
            isBtn={false}
            title="Create Table"
            icon={FaRegPlusSquare}
            open={open}
            setOpen={() => setOpen(!open)}
        >
            <div>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-8">
                        <span className="text-xs text-gray-400 font-medium">
                            Create your Table Name
                        </span>
                        <div className="flex justify-between flex-wrap gap-2">

                            <FormField
                                control={form.control}
                                name="tablename"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Table Name</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="text"
                                                placeholder="Menu Table Name"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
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
                        <Button type="submit" disabled={isLoading} >
                            {isLoading ? (
                                <>
                                    <LoaderCircle size={20} className="animate-spin" /> &nbsp;
                                    Loading...
                                </>
                            ) : (
                                "Add In"
                            )}
                        </Button>
                    </form>
                </Form>
            </div>
        </DialogWrapper>

    )
}

export default TableAddForm
