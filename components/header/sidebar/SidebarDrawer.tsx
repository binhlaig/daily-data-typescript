import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { TiThMenu } from "react-icons/ti";
import { Role } from "@prisma/client";
import { AdminRoutes, InstructorRoutes, LoginRoute, UserRoutes } from "./route";
import SidebarNav from "./SidebarNav";
import { ModeToggle } from "@/components/dark-mode";
import LogOutButton from "../LogoutButton";

const getNavItems = (role: Role) => {
  switch (role) {
    case "ADMIN":
      return AdminRoutes;
    case "INSTRUCTOR":
      return InstructorRoutes;
    case "USER":
      return UserRoutes;
    default:
      return AdminRoutes;
  }
};

const SidebarDrawer = ({ role }: { role: Role }) => {
  const navItems = getNavItems(role);
  return (
    <Drawer>
      <DrawerTrigger className="rounded-full bg-green-100 p-2 text-green-500">
        <TiThMenu size={24} />
      </DrawerTrigger>
      <DrawerContent className="fixed inset-0 mt-0 h-screen w-40">
        <DrawerHeader>
          <div className="flex justify-center">
            <Avatar>
              <AvatarImage src="/app-img.png" />
              <AvatarFallback>BN</AvatarFallback>
            </Avatar>
          </div>
        </DrawerHeader>
        <SidebarNav items={navItems} showTooltip={false} className="p-4" />
        <DrawerFooter>
          <Separator className="my-4" />
          <div className="flex justify-center">
            <ModeToggle />
          </div>
          <DrawerClose>
            <LogOutButton withTooltip={false} />
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

export default SidebarDrawer;
