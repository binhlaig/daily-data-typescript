import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";
import { LuLogOut } from "react-icons/lu";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { CiLogin } from "react-icons/ci";
import { Button } from "../ui/button";

const LogOutButton = ({ withTooltip = false }) => {
  return withTooltip ? (
    <form
      action={async () => {
        "use server";
        await auth.api.signOut({
          headers: headers(),
        });
        redirect("/");
      }}
    >
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <button className=" rounded-full bg-slate-100 p-1 dark:bg-slate-300 dark:text-slate-700">
              <CiLogin size={20} />
            </button>
          </TooltipTrigger>
          <TooltipContent>
          <form
          action={async () => {
            "use server";
            await auth.api.signOut({
              headers: headers(),
            });
            redirect("/sign-in");
          }}
        >
          <Button type="submit">Log Out</Button>
        </form>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </form>
  ) : (
    <form
      action={async () => {
        "use server";
        await auth.api.signOut({
          headers: headers(),
        });
        redirect("/sign-in");
      }}
    >
      <button type="submit" className="flex gap-2">
      <LuLogOut size={18} />
      Log Out</button>
    </form>
  );
};

export default LogOutButton;
