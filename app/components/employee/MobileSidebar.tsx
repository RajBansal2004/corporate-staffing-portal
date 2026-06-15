"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  LayoutDashboard,
  User,
  Bell,
  Wallet,
  CalendarDays,
  Download,
  FileText,
  LifeBuoy,
  Settings,
  LogOut,
} from "lucide-react";
import { useState } from "react";

const menuItems = [
  {
    name: "Dashboard",
    href: "/employee/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "My Profile",
    href: "/employee/profile",
    icon: User,
  },
  {
    name: "HR Notices",
    href: "/employee/notices",
    icon: Bell,
  },
  {
    name: "Payroll",
    href: "/employee/payroll",
    icon: Wallet,
  },
  {
    name: "Attendance",
    href: "/employee/attendance",
    icon: CalendarDays,
  },
  {
    name: "Documents",
    href: "/employee/downloads",
    icon: Download,
  },
  {
    name: "Circulars",
    href: "/employee/circulars",
    icon: FileText,
  },
  {
    name: "Helpdesk",
    href: "/employee/helpdesk",
    icon: LifeBuoy,
  },
  {
    name: "Settings",
    href: "/employee/settings",
    icon: Settings,
  },
];

export default function MobileSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* MOBILE TOPBAR */}
      <div className="lg:hidden h-[74px] bg-white border-b border-[#E5EAF3] px-4 flex items-center justify-between sticky top-0 z-40">

        <div className="flex items-center gap-3">
          <button
            onClick={() => setOpen(true)}
            className="w-10 h-10 flex items-center justify-center"
          >
            <Menu size={24} />
          </button>

          <div>
            <h3 className="text-sm font-bold text-[#0B2A66]">
              COMPANY LOGO
            </h3>

            <p className="text-[10px] text-gray-500">
              Your Tagline Here
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Bell
              size={20}
              className="text-[#0B2A66]"
            />

            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] rounded-full flex items-center justify-center">
              3
            </span>
          </div>

          <Image
            src="/avatar.jpg"
            alt=""
            width={38}
            height={38}
            className="rounded-full"
          />
        </div>
      </div>

      {/* OVERLAY */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 z-40"
        />
      )}

      {/* DRAWER */}
      <aside
        className={`
        fixed
        left-0
        top-0
        h-screen
        w-[280px]
        bg-gradient-to-b
        from-[#0A4BAF]
        to-[#06337D]
        text-white
        z-50
        transition-all
        duration-300

        ${
          open
            ? "translate-x-0"
            : "-translate-x-full"
        }
      `}
      >
        {/* HEADER */}
        <div className="h-[74px] border-b border-white/10 px-5 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <Image
              src="/hero.png"
              alt=""
              width={38}
              height={38}
            />

            <div>
              <h3 className="font-bold text-sm">
                COMPANY LOGO
              </h3>

              <p className="text-[10px] text-white/70">
                Your Tagline Here
              </p>
            </div>
          </div>

          <button onClick={() => setOpen(false)}>
            <X size={22} />
          </button>
        </div>

        {/* MENUS */}
        <div className="p-4">
          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              const active =
                pathname === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`
                    flex
                    items-center
                    gap-3
                    px-4
                    py-3
                    rounded-xl
                    transition

                    ${
                      active
                        ? "bg-white text-[#0A4BAF]"
                        : "hover:bg-white/10"
                    }
                  `}
                >
                  <Icon size={18} />

                  <span className="text-sm font-medium">
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* FOOTER */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">

          <button
            className="
            w-full
            flex
            items-center
            gap-3
            px-4
            py-3
            rounded-xl
            hover:bg-red-500/20
            "
          >
            <LogOut size={18} />

            Logout
          </button>

        </div>
      </aside>
    </>
  );
}