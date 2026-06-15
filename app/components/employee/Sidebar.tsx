"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  User,
  Bell,
  IndianRupee,
  Calendar,
  FileText,
  Building2,
  ClipboardList,
  Settings,
  LogOut,
} from "lucide-react";

const menus = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/employee/dashboard",
  },
  {
    title: "My Profile",
    icon: User,
    href: "/employee/profile",
  },
  {
    title: "HR Notices",
    icon: Bell,
    href: "/employee/notices",
  },
  {
    title: "Payroll",
    icon: IndianRupee,
    href: "/employee/payroll",
  },
  {
    title: "Attendance",
    icon: Calendar,
    href: "/employee/attendance",
  },
  {
    title: "Documents",
    icon: FileText,
    href: "/employee/downloads",
  },
  {
    title: "Company Circulars",
    icon: Building2,
    href: "/employee/circulars",
  },
  {
    title: "Forms & Requests",
    icon: ClipboardList,
    href: "/employee/forms",
  },
  {
    title: "Settings",
    icon: Settings,
    href: "/employee/settings",
  },
  {
    title: "Logout",
    icon: LogOut,
    href: "/logout",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="
      hidden lg:flex
      fixed
      left-0
      top-0
      h-screen
      w-[260px]
      flex-col
      bg-gradient-to-b
      from-[#0A4BAF]
      to-[#06337D]
      text-white
      z-40
      "
    >
      {/* Logo */}
      <div className="h-[74px] border-b border-white/10 px-5 flex items-center gap-3">
        <Image
          src="/logo.png"
          alt="logo"
          width={40}
          height={40}
        />

        <div>
          <h3 className="font-bold text-sm">
            COMPANY LOGO
          </h3>

          <p className="text-[10px] text-white/70">
            Employee Portal
          </p>
        </div>
      </div>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto p-4">
        <nav className="space-y-1">
          {menus.map((item) => {
            const Icon = item.icon;

            const active =
              pathname === item.href;

            return (
              <Link
                key={item.title}
                href={item.href}
                className={`
                relative
                flex
                items-center
                gap-3
                px-4
                py-3
                rounded-xl
                transition-all
                duration-300

                ${
                  active
                    ? `
                    bg-white/15
                    backdrop-blur-xl
                    border
                    border-white/10
                    shadow-lg
                  `
                    : `
                    hover:bg-white/10
                  `
                }
              `}
              >
                {active && (
                  <span
                    className="
                    absolute
                    left-0
                    top-2
                    bottom-2
                    w-1
                    rounded-r-full
                    bg-white
                    "
                  />
                )}

                <Icon
                  size={18}
                  className={
                    active
                      ? "text-white"
                      : "text-white/90"
                  }
                />

                <span
                  className={`
                  text-sm
                  font-medium

                  ${
                    active
                      ? "text-white"
                      : "text-white/90"
                  }
                `}
                >
                  {item.title}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}