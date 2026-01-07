// "use client";

// import { zodResolver } from "@hookform/resolvers/zod";
// import { format } from "date-fns";
// import { CalendarIcon, LoaderCircle } from "lucide-react";
// import { useForm } from "react-hook-form";
// import { z } from "zod";

// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Calendar } from "@/components/ui/calendar";
// import {
//   Form,
//   FormControl,
//   FormDescription,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { useState } from "react";
// import toast from "react-hot-toast";
// import { useRouter } from "next/navigation";
// import { InComeSchema, incomeValues } from "@/lib/zod-vaildations";
// import DialogWrapper from "@/components/common/DailogWrapper";
// import { FaRegPlusSquare } from "react-icons/fa";


// export function InAddForm() {
//   const [isLoading, setIsLoading] = useState(false);
//   const [open, setOpen] = useState(false);
//   const router = useRouter();

//   const form = useForm<incomeValues>({
//     resolver: zodResolver(InComeSchema)
//   });

//   const {
//     handleSubmit,
//     formState: { isSubmitting },
//   } = form;

//   async function onSubmit(values: incomeValues) {

//     try {
//       setIsLoading(true);
//       const res = await fetch("/api/income", {
//         method: "POST",
//         body: JSON.stringify(values),
//       });
//       if (res.ok) {
//         setIsLoading(false);
//         toast.success("created to success");
//         setOpen(false);
//         // form.reset();
//         // router.push("/dashboard")
//         setTimeout(() => {
//           window.location.reload();
//         });
//       }
//     } catch (err) {
//       console.log("[In_Data_POST]", err);
//       toast.error("something worng!")
//     }
//   }

//   return (
//     <DialogWrapper
//       isBtn={false}
//       title="Create Table"
//       icon={FaRegPlusSquare}
//       open={open}
//       setOpen={() => setOpen(!open)}
//     >
//       <div>
//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-8">
//             <h1 className="text-xl font-semibold">Create a new student</h1>
//             <span className="text-xs text-gray-400 font-medium">
//               Authentication Information
//             </span>
//             <div className="flex justify-between flex-wrap gap-4">
//               <FormField
//                 control={form.control}
//                 name="month"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Month</FormLabel>
//                     <FormControl>
//                       <Input type="Month" {...field} />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />
//               <FormField
//                 control={form.control}
//                 name="amount"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Amount</FormLabel>
//                     <FormControl>
//                       <Input
//                         type="text"
//                         placeholder="ငွေ ပမာဏကို ထည့်သွင်းပါ"
//                         {...field}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />
//               <FormField
//                 control={form.control}
//                 name="compamy"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Compamy Name</FormLabel>
//                     <FormControl>
//                       <Input type="text" placeholder="" {...field} />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />
//               <FormField
//                 control={form.control}
//                 name="date"
//                 render={({ field }) => (
//                   <FormItem className="flex flex-col">
//                     <FormLabel>Income date</FormLabel>
//                     <Popover>
//                       <PopoverTrigger asChild>
//                         <FormControl>
//                           <Button
//                             variant={"outline"}
//                             className={cn(
//                               "w-[240px] pl-8 text-left font-normal",
//                               !field.value && "text-muted-foreground"
//                             )}
//                           >
//                             {field.value ? (
//                               format(field.value, "PPP")
//                             ) : (
//                               <span>Your Montly Income date</span>
//                             )}
//                             <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
//                           </Button>
//                         </FormControl>
//                       </PopoverTrigger>
//                       <PopoverContent className="w-auto p-0" align="start">
//                         <Calendar
//                           mode="single"
//                           selected={field.value}
//                           onSelect={field.onChange}
//                           initialFocus
//                         />
//                       </PopoverContent>
//                     </Popover>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />
//             </div>
//             <div className="space-y-4">

//               <FormField
//                 control={form.control}
//                 name="notice"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>မှတ်ချက်် </FormLabel>
//                     <FormControl>
//                       <Textarea
//                         placeholder="လိုအပ်သော မှတ်ချက်များကို ရေးပါ၊"
//                         {...field}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}

//               />

//               <Button type="submit" disabled={isLoading}>
//                 {isLoading ? (
//                   <>
//                     <LoaderCircle size={20} className="animate-spin" /> &nbsp;
//                     Loading...
//                   </>
//                 ) : (
//                   "Add In"
//                 )}
//               </Button>
//             </div>
//           </form>
//         </Form>
//       </div>
//     </DialogWrapper>

//   );
// }



"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon, LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { InComeSchema, incomeValues } from "@/lib/zod-vaildations";
import DialogWrapper from "@/components/common/DailogWrapper";
import { FaRegPlusSquare } from "react-icons/fa";

export function InAddForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const form = useForm<incomeValues>({
    resolver: zodResolver(InComeSchema),
  });

  async function onSubmit(values: incomeValues) {
    setIsLoading(true);
    try {
      const res = await fetch("/api/income", {
        method: "POST",
        headers: { "Content-Type": "application/json" }, // ✅ important
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const msg = await res.text().catch(() => "");
        throw new Error(msg || "Create income failed");
      }

      toast.success("Created income successfully ✅");
      form.reset();
      setOpen(false);
      router.refresh(); // ✅ better than window reload
    } catch (err: any) {
      console.log("[In_Data_POST]", err);
      toast.error(err?.message ?? "Something wrong!");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <DialogWrapper
      isBtn={false}
      title="Add Income"
      icon={FaRegPlusSquare}
      open={open}
      // ✅ stable open control
      setOpen={(v?: any) => setOpen(typeof v === "boolean" ? v : !open)}
    >
      {/* ✅ Glass / Gradient container (keeps same form, just wraps nicer) */}
      <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-emerald-50/35 via-background to-muted/20 dark:from-emerald-900/15 p-5 shadow-sm">
        {/* glow blobs */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-emerald-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-28 h-60 w-60 rounded-full bg-emerald-400/15 blur-3xl" />

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6">
            {/* Header */}
            <div className="space-y-1">
              <h1 className="text-lg font-semibold tracking-wide">
                Create Income
              </h1>
              <p className="text-xs text-muted-foreground">
                Fill income info and save. Dialog will close automatically.
              </p>
            </div>

            {/* Fields grid (same fields, better spacing) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Month */}
              <FormField
                control={form.control}
                name="month"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs text-muted-foreground">
                      Month
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="2026-01"
                        className="bg-background/40 backdrop-blur border-border/60"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Amount */}
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs text-muted-foreground">
                      Amount
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="ငွေ ပမာဏကို ထည့်သွင်းပါ"
                        inputMode="numeric"
                        {...field}
                        className="bg-background/40 backdrop-blur border-border/60"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Company (schema: compamy) */}
              <FormField
                control={form.control}
                name="compamy"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs text-muted-foreground">
                      Company Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="e.g. ABC Co., Ltd"
                        {...field}
                        className="bg-background/40 backdrop-blur border-border/60"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Date */}
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel className="text-xs text-muted-foreground">
                      Income date
                    </FormLabel>

                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            type="button"
                            variant="outline"
                            className={cn(
                              "w-full justify-start pl-8 text-left font-normal bg-background/40 backdrop-blur border-border/60",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value as any, "PPP")
                            ) : (
                              <span>Select income date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>

                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value as any}
                          onSelect={field.onChange}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>

                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Notice */}
            <FormField
              control={form.control}
              name="notice"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs text-muted-foreground">
                    မှတ်ချက်
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="လိုအပ်သော မှတ်ချက်များကို ရေးပါ၊"
                      {...field}
                      className="min-h-[90px] bg-background/40 backdrop-blur border-border/60"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Actions */}
            <div className="flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                className="bg-background/40 backdrop-blur"
                onClick={() => {
                  form.reset();
                }}
                disabled={isLoading}
              >
                Clear
              </Button>

              <Button type="submit" disabled={isLoading} className="gap-2">
                {isLoading ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Add Income"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </DialogWrapper>
  );
}
