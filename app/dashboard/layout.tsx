import { AdminRoutes } from "@/components/header/sidebar/route";
import SidebarNav from "@/components/header/sidebar/SidebarNav";
import { Separator } from "@/components/ui/separator";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
 
  const h = await headers(); // ✅ Next.js 16: async
  const session = await auth.api.getSession({
    headers: Object.fromEntries(h.entries()), // ✅ HeadersInit
  });
  if (!session) {
    return redirect("/sign-in");
  }
  return (
    <div className="flex min-h-screen bg-green-50 dark:bg-black">
      <aside className="hidden w-16 bg-white p-4 dark:bg-black md:block">
        <SidebarNav items={AdminRoutes} showTooltip />
        <Separator className="my-4" />
      </aside>

      <div className="mx-6 w-full flex-1 p-5">{children}</div>
    </div>
  );
}
