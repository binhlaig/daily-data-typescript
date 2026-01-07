'use client'

import { HiOutlineHome } from "react-icons/hi";
import { MdImportantDevices, MdOutlineMenuBook } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import { LiaChalkboardTeacherSolid } from "react-icons/lia";
import { HiOutlineUserGroup, HiOutlineUser } from "react-icons/hi2";
import { LuLayoutDashboard } from "react-icons/lu";
import { BsStopwatch } from "react-icons/bs";
import { CiLogin } from "react-icons/ci";
import { TbMessage } from "react-icons/tb";
import { RiDiscountPercentFill } from "react-icons/ri";
import { FaUserCheck } from "react-icons/fa";
import { MdOutlineTableRestaurant } from "react-icons/md";




export const InstructorRoutes = [
  {
    title: "Home",
    href: "/",
    icon: HiOutlineHome,
  },
  {
    title: "Portal",
    href: "/portal",
    icon: MdImportantDevices,
  },
  {
    title: "Menus",
    href: "/dashnoard/menus",
    icon: RiDiscountPercentFill,
  },
  {
    title: "Messages",
    href: "/portal/messages",
    icon: TbMessage,
  },
  {
    title: "Settings",
    href: "/portal/settings",
    icon: IoSettingsOutline,
  },
];

export const AdminRoutes = [
  {
    title: "Home",
    href: "/",
    icon: HiOutlineHome,
  },
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LuLayoutDashboard,
  },
  {
    title: "Out-Daily",
    href: "/dashboard/daily_data/In_Daily",
    icon: RiDiscountPercentFill ,
  },
  {
    title: "In-Daily",
    href: "/dashboard/daily_data/Out_Daily",
    icon: LiaChalkboardTeacherSolid,
  },
  {
    title: "Menus",
    href: "/dashboard/menus",
    icon: MdOutlineMenuBook,
  },
  {
    title: "Users",
    href: "/dashboard/users",
    icon: FaUserCheck,

  },
  {
    title: "Tables",
    href: "/dashboard/tables",
    icon: MdOutlineTableRestaurant,

  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: IoSettingsOutline,
  },
];

export const UserRoutes = [
  {
    title: "Home",
    href: "/",
    icon: HiOutlineHome,
  },
  {
    title: "Account",
    href: "/user",
    icon: HiOutlineUser,
  },
  {
    title: "Bookings",
    href: "/user/bookings",
    icon: MdOutlineMenuBook,
  },
  {
    title: "Messages",
    href: "/user/messages",
    icon: TbMessage,
  },
];

export const LoginRoute = [
  {
    title: "Login",
    href: "/login",
    icon: CiLogin,
  },
];