
// // "use client";

// // import { zodResolver } from "@hookform/resolvers/zod";
// // import { format } from "date-fns";
// // import { CalendarIcon, LoaderCircle } from "lucide-react";
// // import { useForm } from "react-hook-form";
// // import { useState } from "react";
// // import toast from "react-hot-toast";
// // import { useRouter } from "next/navigation";

// // import { cn } from "@/lib/utils";
// // import { Button } from "@/components/ui/button";
// // import { Calendar } from "@/components/ui/calendar";
// // import {
// //   Form,
// //   FormControl,
// //   FormField,
// //   FormItem,
// //   FormLabel,
// //   FormMessage,
// // } from "@/components/ui/form";
// // import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
// // import { Input } from "@/components/ui/input";
// // import { Textarea } from "@/components/ui/textarea";

// // import DialogWrapper from "@/components/common/DailogWrapper";
// // import { FaRegPlusSquare } from "react-icons/fa";

// // import { outcomeValues, OutSchema } from "@/lib/zod-vaildations";
// // import { ComboboxDemo } from "@/components/Daily/ComboBox";
// // import { BankList, shopes } from "@/lib/utils";

// // export function OutAddForm() {
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [open, setOpen] = useState(false);
// //   const router = useRouter();

// //   const form = useForm<outcomeValues>({
// //     resolver: zodResolver(OutSchema),
// //     // ✅ optional: defaultValues ထည့်ချင်ရင် ထည့်
// //     // defaultValues: { month: "", amount: "", bank: "", shop: "", notice: "" }
// //   });

// //   async function onSubmit(values: outcomeValues) {
// //     setIsLoading(true);

// //     try {
// //       const res = await fetch("/api/outcome", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" }, // ✅ important
// //         body: JSON.stringify(values),
// //       });

// //       if (!res.ok) {
// //         const msg = await res.text().catch(() => "");
// //         throw new Error(msg || "Create outcome failed");
// //       }

// //       toast.success("Created outcome successfully ✅");

// //       // ✅ reset + close + refresh (no full reload)
// //       form.reset();
// //       setOpen(false);
// //       router.refresh(); // ✅ better than window.location.reload()
// //     } catch (err: any) {
// //       console.log("[OUT_Data_POST]", err);
// //       toast.error(err?.message ?? "Something wrong!");
// //     } finally {
// //       setIsLoading(false); // ✅ always stop loading
// //     }
// //   }

// //   return (
// //     <DialogWrapper
// //       isBtn={false}
// //       title="Create Table"
// //       icon={FaRegPlusSquare}
// //       open={open}
// //       // ✅ avoid toggle bug: keep it deterministic
// //       setOpen={(v?: any) => setOpen(typeof v === "boolean" ? v : !open)}
// //     >
// //       <div>
// //         <Form {...form}>
// //           <form
// //             onSubmit={form.handleSubmit(onSubmit)}
// //             className="flex flex-col gap-8"
// //           >
// //             {/* ✅ copy only (design unchanged) */}
// //             <h1 className="text-xl font-semibold">Create Outcome</h1>
// //             <span className="text-xs text-gray-400 font-medium">
// //               Outcome Information
// //             </span>

// //             <div className="flex justify-between flex-wrap gap-4">
// //               {/* DATE */}
// //               <FormField
// //                 control={form.control}
// //                 name="date"
// //                 render={({ field }) => (
// //                   <FormItem className="flex flex-col">
// //                     <FormLabel>Out-Come date</FormLabel>
// //                     <Popover>
// //                       <PopoverTrigger asChild>
// //                         <FormControl>
// //                           <Button
// //                             type="button"
// //                             variant={"outline"}
// //                             className={cn(
// //                               "w-[240px] pl-8 text-left font-normal",
// //                               !field.value && "text-muted-foreground"
// //                             )}
// //                             aria-label="Pick date"
// //                           >
// //                             {field.value ? (
// //                               format(field.value, "PPP")
// //                             ) : (
// //                               <span>Select outcome date</span>
// //                             )}
// //                             <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
// //                           </Button>
// //                         </FormControl>
// //                       </PopoverTrigger>
// //                       <PopoverContent className="w-auto p-0" align="start">
// //                         <Calendar
// //                           mode="single"
// //                           selected={field.value}
// //                           onSelect={field.onChange}
// //                           initialFocus
// //                         />
// //                       </PopoverContent>
// //                     </Popover>
// //                     <FormMessage />
// //                   </FormItem>
// //                 )}
// //               />

// //               {/* MONTH */}
// //               <FormField
// //                 control={form.control}
// //                 name="month"
// //                 render={({ field }) => (
// //                   <FormItem>
// //                     <FormLabel>Month</FormLabel>
// //                     <FormControl>
// //                       <Input placeholder="e.g. 2026-01" {...field} />
// //                     </FormControl>
// //                     <FormMessage />
// //                   </FormItem>
// //                 )}
// //               />

// //               {/* AMOUNT */}
// //               <FormField
// //                 control={form.control}
// //                 name="amount"
// //                 render={({ field }) => (
// //                   <FormItem>
// //                     <FormLabel>Amount</FormLabel>
// //                     <FormControl>
// //                       <Input
// //                         type="text"
// //                         placeholder="ငွေ ပမာဏကို ထည့်သွင်းပါ"
// //                         {...field}
// //                         inputMode="numeric"
// //                       />
// //                     </FormControl>
// //                     <FormMessage />
// //                   </FormItem>
// //                 )}
// //               />

// //               {/* BANK */}
// //               <FormField
// //                 control={form.control}
// //                 name="bank"
// //                 render={({ field }) => (
// //                   <FormItem className="flex flex-col">
// //                     <FormLabel>
// //                       Bank <span className="text-red-500">*</span>
// //                     </FormLabel>
// //                     <FormControl>
// //                       {/* ✅ keep same component, just pass value/onChange */}
// //                       <ComboboxDemo options={BankList} {...field} />
// //                     </FormControl>
// //                     <FormMessage />
// //                   </FormItem>
// //                 )}
// //               />

// //               {/* SHOP */}
// //               <FormField
// //                 control={form.control}
// //                 name="shop"
// //                 render={({ field }) => (
// //                   <FormItem className="flex flex-col">
// //                     <FormLabel>
// //                       Shop <span className="text-red-500">*</span>
// //                     </FormLabel>
// //                     <FormControl>
// //                       <ComboboxDemo options={shopes} {...field} />
// //                     </FormControl>
// //                     <FormMessage />
// //                   </FormItem>
// //                 )}
// //               />
// //             </div>

// //             <div className="space-y-4">
// //               {/* NOTICE */}
// //               <FormField
// //                 control={form.control}
// //                 name="notice"
// //                 render={({ field }) => (
// //                   <FormItem>
// //                     <FormLabel>မှတ်ချက်</FormLabel>
// //                     <FormControl>
// //                       <Textarea
// //                         placeholder="လိုအပ်သော မှတ်ချက်များကို ရေးပါ၊"
// //                         {...field}
// //                       />
// //                     </FormControl>
// //                     <FormMessage />
// //                   </FormItem>
// //                 )}
// //               />

// //               {/* ✅ submit */}
// //               <Button
// //                 type="submit"
// //                 disabled={isLoading}
// //                 className="w-full sm:w-auto"
// //                 aria-busy={isLoading}
// //               >
// //                 {isLoading ? (
// //                   <>
// //                     <LoaderCircle size={20} className="animate-spin" />
// //                     &nbsp; Loading...
// //                   </>
// //                 ) : (
// //                   "Add Out"
// //                 )}
// //               </Button>
// //             </div>
// //           </form>
// //         </Form>
// //       </div>
// //     </DialogWrapper>
// //   );
// // }



// // "use client";

// // import { zodResolver } from "@hookform/resolvers/zod";
// // import { format } from "date-fns";
// // import { CalendarIcon, LoaderCircle } from "lucide-react";
// // import { useForm } from "react-hook-form";
// // import { useState } from "react";
// // import toast from "react-hot-toast";
// // import { useRouter } from "next/navigation";

// // import { cn } from "@/lib/utils";
// // import { Button } from "@/components/ui/button";
// // import { Calendar } from "@/components/ui/calendar";
// // import {
// //   Form,
// //   FormControl,
// //   FormField,
// //   FormItem,
// //   FormLabel,
// //   FormMessage,
// // } from "@/components/ui/form";
// // import {
// //   Popover,
// //   PopoverContent,
// //   PopoverTrigger,
// // } from "@/components/ui/popover";
// // import { Input } from "@/components/ui/input";
// // import { Textarea } from "@/components/ui/textarea";

// // import DialogWrapper from "@/components/common/DailogWrapper";
// // import { FaRegPlusSquare } from "react-icons/fa";

// // import { outcomeValues, OutSchema } from "@/lib/zod-vaildations";
// // import { ComboboxDemo } from "@/components/Daily/ComboBox";
// // import { BankList, shopes } from "@/lib/utils";

// // export function OutAddForm() {
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [open, setOpen] = useState(false);
// //   const router = useRouter();

// //   const form = useForm<outcomeValues>({
// //     resolver: zodResolver(OutSchema),
// //     defaultValues: {
// //       date: undefined,
// //       month: "",
// //       amount: "",
// //       bank: "",
// //       shop: "",
// //       notice: "",
// //     },
// //   });

// //   async function onSubmit(values: outcomeValues) {
// //     setIsLoading(true);

// //     try {
// //       // ✅ IMPORTANT:
// //       // date is Date in form state. Convert to ISO for API if your backend expects string.
// //       const payload = {
// //         ...values,
// //         date: values.date instanceof Date ? values.date.toISOString() : values.date,
// //       };

// //       const res = await fetch("/api/outcome", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify(payload),
// //       });

// //       if (!res.ok) {
// //         const msg = await res.text().catch(() => "");
// //         throw new Error(msg || "Create outcome failed");
// //       }

// //       toast.success("Created outcome successfully ✅");

// //       form.reset({
// //         date: undefined,
// //         month: "",
// //         amount: "",
// //         bank: "",
// //         shop: "",
// //         notice: "",
// //       });

// //       setOpen(false);
// //       router.refresh();
// //     } catch (err: any) {
// //       console.log("[OUT_Data_POST]", err);
// //       toast.error(err?.message ?? "Something wrong!");
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   }

// //   return (
// //     <DialogWrapper
// //       isBtn={false}
// //       title="Create Table"
// //       icon={FaRegPlusSquare}
// //       open={open}
// //       setOpen={(v?: any) => setOpen(typeof v === "boolean" ? v : !open)}
// //     >
// //       <div>
// //         <Form {...form}>
// //           <form
// //             onSubmit={form.handleSubmit(onSubmit)}
// //             className="flex flex-col gap-8"
// //           >
// //             <h1 className="text-xl font-semibold">Create Outcome</h1>
// //             <span className="text-xs text-gray-400 font-medium">
// //               Outcome Information
// //             </span>

// //             <div className="flex justify-between flex-wrap gap-4">
// //               {/* ✅ DATE */}
// //               <FormField
// //                 control={form.control}
// //                 name="date"
// //                 render={({ field }) => (
// //                   <FormItem className="flex flex-col">
// //                     <FormLabel>Out-Come date</FormLabel>

// //                     <Popover>
// //                       <PopoverTrigger asChild>
// //                         <FormControl>
// //                           <Button
// //                             type="button"
// //                             variant={"outline"}
// //                             className={cn(
// //                               "w-[240px] pl-8 text-left font-normal",
// //                               !field.value && "text-muted-foreground"
// //                             )}
// //                             aria-label="Pick date"
// //                           >
// //                             {field.value ? (
// //                               format(field.value, "PPP")
// //                             ) : (
// //                               <span>Select outcome date</span>
// //                             )}
// //                             <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
// //                           </Button>
// //                         </FormControl>
// //                       </PopoverTrigger>

// //                       <PopoverContent className="w-auto p-0" align="start">
// //                         <Calendar
// //                           mode="single"
// //                           selected={field.value}
// //                           onSelect={(d) => {
// //                             if (!d) return; // click outside / deselect
// //                             field.onChange(d); // ✅ store Date
// //                             // ✅ auto month from date
// //                             form.setValue("month", format(d, "yyyy-MM"), {
// //                               shouldValidate: true,
// //                               shouldDirty: true,
// //                             });
// //                           }}
// //                           initialFocus
// //                         />
// //                       </PopoverContent>
// //                     </Popover>

// //                     <FormMessage />
// //                   </FormItem>
// //                 )}
// //               />

// //               {/* ✅ MONTH */}
// //               <FormField
// //                 control={form.control}
// //                 name="month"
// //                 render={({ field }) => (
// //                   <FormItem>
// //                     <FormLabel>Month</FormLabel>
// //                     <FormControl>
// //                       <Input placeholder="e.g. 2026-01" {...field} />
// //                     </FormControl>
// //                     <FormMessage />
// //                   </FormItem>
// //                 )}
// //               />

// //               {/* ✅ AMOUNT */}
// //               <FormField
// //                 control={form.control}
// //                 name="amount"
// //                 render={({ field }) => (
// //                   <FormItem>
// //                     <FormLabel>Amount</FormLabel>
// //                     <FormControl>
// //                       <Input
// //                         type="text"
// //                         placeholder="ငွေ ပမာဏကို ထည့်သွင်းပါ"
// //                         {...field}
// //                         inputMode="numeric"
// //                       />
// //                     </FormControl>
// //                     <FormMessage />
// //                   </FormItem>
// //                 )}
// //               />

// //               {/* ✅ BANK */}
// //               <FormField
// //                 control={form.control}
// //                 name="bank"
// //                 render={({ field }) => (
// //                   <FormItem className="flex flex-col">
// //                     <FormLabel>
// //                       Bank <span className="text-red-500">*</span>
// //                     </FormLabel>
// //                     <FormControl>
// //                       <ComboboxDemo
// //                         options={BankList}
// //                         value={field.value}
// //                         onChange={field.onChange}
// //                       />
// //                     </FormControl>
// //                     <FormMessage />
// //                   </FormItem>
// //                 )}
// //               />

// //               {/* ✅ SHOP */}
// //               <FormField
// //                 control={form.control}
// //                 name="shop"
// //                 render={({ field }) => (
// //                   <FormItem className="flex flex-col">
// //                     <FormLabel>
// //                       Shop <span className="text-red-500">*</span>
// //                     </FormLabel>
// //                     <FormControl>
// //                       <ComboboxDemo
// //                         options={shopes}
// //                         value={field.value}
// //                         onChange={field.onChange}
// //                       />
// //                     </FormControl>
// //                     <FormMessage />
// //                   </FormItem>
// //                 )}
// //               />
// //             </div>

// //             <div className="space-y-4">
// //               {/* ✅ NOTICE */}
// //               <FormField
// //                 control={form.control}
// //                 name="notice"
// //                 render={({ field }) => (
// //                   <FormItem>
// //                     <FormLabel>မှတ်ချက်</FormLabel>
// //                     <FormControl>
// //                       <Textarea
// //                         placeholder="လိုအပ်သော မှတ်ချက်များကို ရေးပါ၊"
// //                         {...field}
// //                       />
// //                     </FormControl>
// //                     <FormMessage />
// //                   </FormItem>
// //                 )}
// //               />

// //               {/* ✅ SUBMIT */}
// //               <Button
// //                 type="submit"
// //                 disabled={isLoading}
// //                 className="w-full sm:w-auto"
// //                 aria-busy={isLoading}
// //               >
// //                 {isLoading ? (
// //                   <>
// //                     <LoaderCircle size={20} className="animate-spin" />
// //                     &nbsp; Loading...
// //                   </>
// //                 ) : (
// //                   "Add Out"
// //                 )}
// //               </Button>
// //             </div>
// //           </form>
// //         </Form>
// //       </div>
// //     </DialogWrapper>
// //   );
// // }




// "use client";

// import { zodResolver } from "@hookform/resolvers/zod";
// import { format } from "date-fns";
// import { CalendarIcon, LoaderCircle } from "lucide-react";
// import { useForm } from "react-hook-form";
// import { useState } from "react";
// import toast from "react-hot-toast";
// import { useRouter } from "next/navigation";

// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Calendar } from "@/components/ui/calendar";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";

// import DialogWrapper from "@/components/common/DailogWrapper";
// import { FaRegPlusSquare } from "react-icons/fa";

// import { outcomeValues, OutSchema } from "@/lib/zod-vaildations";
// import { ComboboxDemo } from "@/components/Daily/ComboBox";
// import { BankList, shopes } from "@/lib/utils";

// export function OutAddForm() {
//   const [isLoading, setIsLoading] = useState(false);
//   const [open, setOpen] = useState(false);
//   const router = useRouter();

//   const form = useForm<outcomeValues>({
//     resolver: zodResolver(OutSchema),
//     defaultValues: {
//       date: undefined,
//       month: "",
//       amount: "",
//       bank: "",
//       shop: "",
//       notice: "",
//     },
//   });

//   async function onSubmit(values: outcomeValues) {
//     setIsLoading(true);

//     try {
//       // ✅ date -> ISO (if backend expects string)
//       const payload = {
//         ...values,
//         date: values.date instanceof Date ? values.date.toISOString() : values.date,
//       };

//       const res = await fetch("/api/outcome", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) {
//         const msg = await res.text().catch(() => "");
//         throw new Error(msg || "Create outcome failed");
//       }

//       toast.success("Created outcome successfully ✅");

//       form.reset({
//         date: undefined,
//         month: "",
//         amount: "",
//         bank: "",
//         shop: "",
//         notice: "",
//       });

//       setOpen(false);
//       router.refresh();
//     } catch (err: any) {
//       console.log("[OUT_Data_POST]", err);
//       toast.error(err?.message ?? "Something wrong!");
//     } finally {
//       setIsLoading(false);
//     }
//   }

//   return (
//     <DialogWrapper
//       isBtn={false}
//       title="Add Outcome"
//       icon={FaRegPlusSquare}
//       open={open}
//       setOpen={(v?: any) => setOpen(typeof v === "boolean" ? v : !open)}
//     >
//       {/* ✅ Glass / Gradient red theme */}
//       <div className="">
//         {/* glow blobs */}
//         <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-rose-500/25 blur-3xl" />
//         <div className="pointer-events-none absolute -bottom-28 -left-28 h-60 w-60 rounded-full bg-rose-400/15 blur-3xl" />

//         <Form {...form}>
//           <form
//             onSubmit={form.handleSubmit(onSubmit)}
//             className="flex flex-col gap-6"
//           >
//             {/* Header */}
//             <div className="space-y-1">
//               <h1 className="text-lg font-semibold tracking-wide">
//                 Create Outcome
//               </h1>
//               <p className="text-xs text-muted-foreground">
//                 Fill outcome info and save. Month auto-fills from date.
//               </p>
//             </div>

//             {/* Fields (same fields, better layout) */}
//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//               {/* DATE */}
//               <FormField
//                 control={form.control}
//                 name="date"
//                 render={({ field }) => (
//                   <FormItem className="flex flex-col">
//                     <FormLabel className="text-xs text-muted-foreground">
//                       Out-Come date
//                     </FormLabel>

//                     <Popover>
//                       <PopoverTrigger asChild>
//                         <FormControl>
//                           <Button
//                             type="button"
//                             variant="outline"
//                             className={cn(
//                               "w-full justify-start pl-8 text-left font-normal bg-background/40 backdrop-blur border-border/60",
//                               !field.value && "text-muted-foreground"
//                             )}
//                             aria-label="Pick date"
//                           >
//                             {field.value ? (
//                               format(field.value as any, "PPP")
//                             ) : (
//                               <span>Select outcome date</span>
//                             )}
//                             <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
//                           </Button>
//                         </FormControl>
//                       </PopoverTrigger>

//                       <PopoverContent className="w-auto p-0" align="start">
//                         <Calendar
//                           mode="single"
//                           selected={field.value as any}
//                           onSelect={(d) => {
//                             if (!d) return;
//                             field.onChange(d);

//                             // ✅ auto month from date
//                             form.setValue("month", format(d, "yyyy-MM"), {
//                               shouldValidate: true,
//                               shouldDirty: true,
//                             });
//                           }}
//                           initialFocus
//                         />
//                       </PopoverContent>
//                     </Popover>

//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* MONTH */}
//               <FormField
//                 control={form.control}
//                 name="month"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel className="text-xs text-muted-foreground">
//                       Month
//                     </FormLabel>
//                     <FormControl>
//                       <Input
//                         placeholder="e.g. 2026-01"
//                         {...field}
//                         className="bg-background/40 backdrop-blur border-border/60"
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* AMOUNT */}
//               <FormField
//                 control={form.control}
//                 name="amount"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel className="text-xs text-muted-foreground">
//                       Amount
//                     </FormLabel>
//                     <FormControl>
//                       <Input
//                         type="text"
//                         placeholder="ငွေ ပမာဏကို ထည့်သွင်းပါ"
//                         inputMode="numeric"
//                         {...field}
//                         className="bg-background/40 backdrop-blur border-border/60"
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* BANK */}
//               <FormField
//                 control={form.control}
//                 name="bank"
//                 render={({ field }) => (
//                   <FormItem className="flex flex-col">
//                     <FormLabel className="text-xs text-muted-foreground">
//                       Bank <span className="text-rose-600">*</span>
//                     </FormLabel>
//                     <FormControl>
//                       <ComboboxDemo
//                         options={BankList}
//                         value={field.value}
//                         onChange={field.onChange}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* SHOP */}
//               <FormField
//                 control={form.control}
//                 name="shop"
//                 render={({ field }) => (
//                   <FormItem className="flex flex-col">
//                     <FormLabel className="text-xs text-muted-foreground">
//                       Shop <span className="text-rose-600">*</span>
//                     </FormLabel>
//                     <FormControl>
//                       <ComboboxDemo
//                         options={shopes}
//                         value={field.value}
//                         onChange={field.onChange}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />
//             </div>

//             {/* NOTICE */}
//             <FormField
//               control={form.control}
//               name="notice"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel className="text-xs text-muted-foreground">
//                     မှတ်ချက်
//                   </FormLabel>
//                   <FormControl>
//                     <Textarea
//                       placeholder="လိုအပ်သော မှတ်ချက်များကို ရေးပါ၊"
//                       {...field}
//                       className="min-h-[90px] bg-background/40 backdrop-blur border-border/60"
//                     />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />

//             {/* Actions */}
//             <div className="flex items-center justify-end gap-2">
//               <Button
//                 type="button"
//                 variant="outline"
//                 className="bg-background/40 backdrop-blur"
//                 onClick={() =>
//                   form.reset({
//                     date: undefined,
//                     month: "",
//                     amount: "",
//                     bank: "",
//                     shop: "",
//                     notice: "",
//                   })
//                 }
//                 disabled={isLoading}
//               >
//                 Clear
//               </Button>

//               <Button type="submit" disabled={isLoading} className="gap-2">
//                 {isLoading ? (
//                   <>
//                     <LoaderCircle size={18} className="animate-spin" />
//                     Saving...
//                   </>
//                 ) : (
//                   "Add Outcome"
//                 )}
//               </Button>
//             </div>
//           </form>
//         </Form>
//       </div>
//     </DialogWrapper>
//   );
// }



// "use client";

// import { zodResolver } from "@hookform/resolvers/zod";
// import { format } from "date-fns";
// import { CalendarIcon, LoaderCircle } from "lucide-react";
// import { useForm } from "react-hook-form";
// import { useState } from "react";
// import toast from "react-hot-toast";
// import { useRouter } from "next/navigation";

// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Calendar } from "@/components/ui/calendar";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";

// import DialogWrapper from "@/components/common/DailogWrapper";
// import { FaRegPlusSquare } from "react-icons/fa";

// import { outcomeValues, OutSchema } from "@/lib/zod-vaildations";
// import { ComboboxDemo } from "@/components/Daily/ComboBox";
// import { BankList, shopes } from "@/lib/utils";

// export function OutAddForm() {
//   const [isLoading, setIsLoading] = useState(false);
//   const [open, setOpen] = useState(false);
//   const router = useRouter();

//   const form = useForm<outcomeValues>({
//     resolver: zodResolver(OutSchema),
//     defaultValues: {
//       date: undefined,
//       month: "",
//       amount: "",
//       bank: "",
//       shop: "",
//       notice: "",
//     },
//   });

//   async function onSubmit(values: outcomeValues) {
//     setIsLoading(true);
//     try {
//       const payload = {
//         ...values,
//         date: values.date instanceof Date ? values.date.toISOString() : values.date,
//       };

//       const res = await fetch("/api/outcome", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) {
//         const msg = await res.text().catch(() => "");
//         throw new Error(msg || "Create outcome failed");
//       }

//       toast.success("Created outcome successfully ✅");

//       form.reset({
//         date: undefined,
//         month: "",
//         amount: "",
//         bank: "",
//         shop: "",
//         notice: "",
//       });

//       setOpen(false);
//       router.refresh();
//     } catch (err: any) {
//       console.log("[OUT_Data_POST]", err);
//       toast.error(err?.message ?? "Something wrong!");
//     } finally {
//       setIsLoading(false);
//     }
//   }

//   return (
//     <DialogWrapper
//       isBtn={false}
//       title="Add Outcome"
//       icon={FaRegPlusSquare}
//       open={open}
//       setOpen={(v?: any) => setOpen(typeof v === "boolean" ? v : !open)}
//     >
//       {/* ✅ bg -> WHITE */}
//       <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
//         {/* ✅ glow blobs visible on white
//         <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-rose-500/30 blur-3xl" />
//         <div className="pointer-events-none absolute -bottom-28 -left-28 h-60 w-60 rounded-full bg-rose-400/20 blur-3xl" /> */}

//         {/* subtle overlay */}
//         <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-rose-500/5 via-transparent to-transparent" />

//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSubmit)} className="relative flex flex-col gap-6">
//             {/* Header */}
//             <div className="space-y-1">
//               <h1 className="text-lg font-semibold tracking-wide text-gray-900">
//                 Create Outcome
//               </h1>
//               <p className="text-xs text-gray-500">
//                 Fill outcome info and save. Month auto-fills from date.
//               </p>
//             </div>

//             {/* Fields */}
//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//               {/* DATE */}
//               <FormField
//                 control={form.control}
//                 name="date"
//                 render={({ field }) => (
//                   <FormItem className="flex flex-col">
//                     <FormLabel className="text-xs text-gray-600">
//                       Out-Come date
//                     </FormLabel>

//                     <Popover>
//                       <PopoverTrigger asChild>
//                         <FormControl>
//                           <Button
//                             type="button"
//                             variant="outline"
//                             className={cn(
//                               "w-full justify-start pl-8 text-left font-normal bg-white border-gray-200 hover:bg-gray-50",
//                               !field.value && "text-gray-400"
//                             )}
//                             aria-label="Pick date"
//                           >
//                             {field.value ? (
//                               format(field.value as any, "PPP")
//                             ) : (
//                               <span>Select outcome date</span>
//                             )}
//                             <CalendarIcon className="ml-auto h-4 w-4 opacity-60" />
//                           </Button>
//                         </FormControl>
//                       </PopoverTrigger>

//                       <PopoverContent className="w-auto p-0 rounded-2xl border border-gray-200 bg-white" align="start">
//                         <Calendar
//                           mode="single"
//                           selected={field.value as any}
//                           onSelect={(d) => {
//                             if (!d) return;
//                             field.onChange(d);
//                             form.setValue("month", format(d, "yyyy-MM"), {
//                               shouldValidate: true,
//                               shouldDirty: true,
//                             });
//                           }}
//                           initialFocus
//                         />
//                       </PopoverContent>
//                     </Popover>

//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* MONTH */}
//               <FormField
//                 control={form.control}
//                 name="month"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel className="text-xs text-gray-600">Month</FormLabel>
//                     <FormControl>
//                       <Input
//                         placeholder="e.g. 2026-01"
//                         {...field}
//                         className="bg-white border-gray-200"
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* AMOUNT */}
//               <FormField
//                 control={form.control}
//                 name="amount"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel className="text-xs text-gray-600">Amount</FormLabel>
//                     <FormControl>
//                       <Input
//                         type="text"
//                         placeholder="ငွေ ပမာဏကို ထည့်သွင်းပါ"
//                         inputMode="numeric"
//                         {...field}
//                         className="bg-white border-gray-200"
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* BANK */}
//               <FormField
//                 control={form.control}
//                 name="bank"
//                 render={({ field }) => (
//                   <FormItem className="flex flex-col">
//                     <FormLabel className="text-xs text-gray-600">
//                       Bank <span className="text-rose-600">*</span>
//                     </FormLabel>
//                     <FormControl>
//                       <ComboboxDemo
//                         options={BankList}
//                         value={field.value}
//                         onChange={field.onChange}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* SHOP */}
//               <FormField
//                 control={form.control}
//                 name="shop"
//                 render={({ field }) => (
//                   <FormItem className="flex flex-col">
//                     <FormLabel className="text-xs text-gray-600">
//                       Shop <span className="text-rose-600">*</span>
//                     </FormLabel>
//                     <FormControl>
//                       <ComboboxDemo
//                         options={shopes}
//                         value={field.value}
//                         onChange={field.onChange}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />
//             </div>

//             {/* NOTICE */}
//             <FormField
//               control={form.control}
//               name="notice"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel className="text-xs text-gray-600">မှတ်ချက်</FormLabel>
//                   <FormControl>
//                     <Textarea
//                       placeholder="လိုအပ်သော မှတ်ချက်များကို ရေးပါ၊"
//                       {...field}
//                       className="min-h-[90px] bg-white border-gray-200"
//                     />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />

//             {/* Actions */}
//             <div className="flex items-center justify-end gap-2">
//               <Button
//                 type="button"
//                 variant="outline"
//                 className="bg-white border-gray-200"
//                 onClick={() =>
//                   form.reset({
//                     date: undefined,
//                     month: "",
//                     amount: "",
//                     bank: "",
//                     shop: "",
//                     notice: "",
//                   })
//                 }
//                 disabled={isLoading}
//               >
//                 Clear
//               </Button>

//               <Button
//                 type="submit"
//                 disabled={isLoading}
//                 className="gap-2 bg-rose-600 hover:bg-rose-700 text-white"
//               >
//                 {isLoading ? (
//                   <>
//                     <LoaderCircle size={18} className="animate-spin" />
//                     Saving...
//                   </>
//                 ) : (
//                   "Add Outcome"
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

import DialogWrapper from "@/components/common/DailogWrapper";
import { FaRegPlusSquare } from "react-icons/fa";

import { outcomeValues, OutSchema } from "@/lib/zod-vaildations";
import { ComboboxDemo } from "@/components/Daily/ComboBox";
import { BankList, shopes } from "@/lib/utils";

export function OutAddForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const form = useForm<outcomeValues>({
    resolver: zodResolver(OutSchema),
    defaultValues: {
      date: undefined,
      month: "",
      amount: "",
      bank: "",
      shop: "",
      notice: "",
    },
  });

  async function onSubmit(values: outcomeValues) {
    setIsLoading(true);
    try {
      const payload = {
        ...values,
        date: values.date instanceof Date ? values.date.toISOString() : values.date,
      };

      const res = await fetch("/api/outcome", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const msg = await res.text().catch(() => "");
        throw new Error(msg || "Create outcome failed");
      }

      toast.success("Created outcome successfully ✅");

      form.reset({
        date: undefined,
        month: "",
        amount: "",
        bank: "",
        shop: "",
        notice: "",
      });

      setOpen(false);
      router.refresh();
    } catch (err: any) {
      console.log("[OUT_Data_POST]", err);
      toast.error(err?.message ?? "Something wrong!");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <DialogWrapper
      isBtn={false}
      title="Add Outcome"
      icon={FaRegPlusSquare}
      open={open}
      setOpen={(v?: any) => setOpen(typeof v === "boolean" ? v : !open)}
    >
      {/* ✅ Light: white | Dark: deep panel */}
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border p-5 shadow-sm",
          "bg-white border-gray-200",
          "dark:bg-gray-900 dark:border-gray-800"
        )}
      >
        {/* ✅ subtle overlay (works for both) */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-rose-500/5 via-transparent to-transparent" />

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="relative flex flex-col gap-6"
          >
            {/* Header */}
            <div className="space-y-1">
              <h1 className="text-lg font-semibold tracking-wide text-gray-900 dark:text-gray-100">
                Create Outcome
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Fill outcome info and save. Month auto-fills from date.
              </p>
            </div>

            {/* Fields */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* DATE */}
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel className="text-xs text-gray-600 dark:text-gray-300">
                      Out-Come date
                    </FormLabel>

                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            type="button"
                            variant="outline"
                            className={cn(
                              "w-full justify-start pl-8 text-left font-normal",
                              "bg-white border-gray-200 hover:bg-gray-50",
                              "dark:bg-gray-950 dark:border-gray-800 dark:hover:bg-gray-900",
                              !field.value && "text-gray-400 dark:text-gray-500"
                            )}
                            aria-label="Pick date"
                          >
                            {field.value ? (
                              format(field.value as any, "PPP")
                            ) : (
                              <span>Select outcome date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-60 dark:opacity-80" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>

                      <PopoverContent
                        className={cn(
                          "w-auto p-0 rounded-2xl border",
                          "bg-white border-gray-200",
                          "dark:bg-gray-950 dark:border-gray-800"
                        )}
                        align="start"
                      >
                        {/* ✅ calendar inherits shadcn theme tokens; container bg fixed above */}
                        <Calendar
                          mode="single"
                          selected={field.value as any}
                          onSelect={(d) => {
                            if (!d) return;
                            field.onChange(d);
                            form.setValue("month", format(d, "yyyy-MM"), {
                              shouldValidate: true,
                              shouldDirty: true,
                            });
                          }}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>

                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* MONTH */}
              <FormField
                control={form.control}
                name="month"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs text-gray-600 dark:text-gray-300">
                      Month
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. 2026-01"
                        {...field}
                        className={cn(
                          "bg-white border-gray-200 text-gray-900 placeholder:text-gray-400",
                          "dark:bg-gray-950 dark:border-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500"
                        )}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* AMOUNT */}
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs text-gray-600 dark:text-gray-300">
                      Amount
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="ငွေ ပမာဏကို ထည့်သွင်းပါ"
                        inputMode="numeric"
                        {...field}
                        className={cn(
                          "bg-white border-gray-200 text-gray-900 placeholder:text-gray-400",
                          "dark:bg-gray-950 dark:border-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500"
                        )}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* BANK */}
              <FormField
                control={form.control}
                name="bank"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel className="text-xs text-gray-600 dark:text-gray-300">
                      Bank <span className="text-rose-600 dark:text-rose-400">*</span>
                    </FormLabel>
                    <FormControl>
                      <ComboboxDemo
                        options={BankList}
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* SHOP */}
              <FormField
                control={form.control}
                name="shop"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel className="text-xs text-gray-600 dark:text-gray-300">
                      Shop <span className="text-rose-600 dark:text-rose-400">*</span>
                    </FormLabel>
                    <FormControl>
                      <ComboboxDemo
                        options={shopes}
                        value={field.value}
                        onChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* NOTICE */}
            <FormField
              control={form.control}
              name="notice"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs text-gray-600 dark:text-gray-300">
                    မှတ်ချက်
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="လိုအပ်သော မှတ်ချက်များကို ရေးပါ၊"
                      {...field}
                      className={cn(
                        "min-h-[90px] bg-white border-gray-200 text-gray-900 placeholder:text-gray-400",
                        "dark:bg-gray-950 dark:border-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500"
                      )}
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
                className={cn(
                  "bg-white border-gray-200 text-gray-900 hover:bg-gray-50",
                  "dark:bg-gray-950 dark:border-gray-800 dark:text-gray-100 dark:hover:bg-gray-900"
                )}
                onClick={() =>
                  form.reset({
                    date: undefined,
                    month: "",
                    amount: "",
                    bank: "",
                    shop: "",
                    notice: "",
                  })
                }
                disabled={isLoading}
              >
                Clear
              </Button>

              <Button
                type="submit"
                disabled={isLoading}
                className="gap-2 bg-rose-600 hover:bg-rose-700 text-white dark:bg-rose-500 dark:hover:bg-rose-600"
              >
                {isLoading ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Add Outcome"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </DialogWrapper>
  );
}
