"use client";
import { string, z } from "zod";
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
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { CalendarIcon, LoaderCircle } from "lucide-react";
import { BankList, cn, shopes } from "@/lib/utils";
import { Textarea } from "@/components/ui/textarea";
import { ComboboxDemo } from "@/components/Daily/ComboBox";
import toast from "react-hot-toast";
import { useState } from "react";
import { outcomeValues, OutSchema } from "@/lib/zod-vaildations";


const AddOutForm = () => {

  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  // 1. Define your form.
  const form = useForm<outcomeValues>({
    resolver: zodResolver(OutSchema),
  
  });


  // 2. Define a submit handler.
  const onSubmit = async (values:outcomeValues) => {
    //console.log(values);
    try {
      setIsLoading(true);
      const res = await fetch("/api/outcome", {
        method: "POST",
        body: JSON.stringify(values),
      });
      if(res.ok){
        setIsLoading(false);
        toast.success( "created to success")
        router.push("/dashboard/daily_data/In_Daily")
      }
    } catch (err) {
      console.log("[OUT_Data_POST]", err);
      toast.error("something worng!")
      
    }
  };

  
  return (
    <Card className="w-full max-w-md mx-auto">
    <CardHeader>
      <CardTitle className="text-green-700">Add Daily Out</CardTitle>
      <CardDescription className="text-blue-700">
        မှန်ကန်သော မူရင်းပမဏကို ထည့်သွင်းပါ
      </CardDescription>
    </CardHeader>
    <CardContent> 
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-2"
          >
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Out-Come date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-[240px] pl-8 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Your Montly Income date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="month"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Month</FormLabel>
                    <FormControl>
                      <Input placeholder="" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Amount</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      placeholder="ငွေ ပမာဏကို ထည့်သွင်းပါ"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="bank"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>
                    Bank <span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <ComboboxDemo options={BankList} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="shop"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Shop <span className="text-red-500">*</span></FormLabel>
                  <FormControl>
                   <ComboboxDemo options={shopes} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="notice"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notice</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="လိုအပ်သော မှတ်ချက်များကို ရေးပါ၊"
                      {...field}
                    />

                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
           <Button type="submit" disabled={isLoading}>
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
    </CardContent>
  </Card>

   
  );
};

export default AddOutForm;
