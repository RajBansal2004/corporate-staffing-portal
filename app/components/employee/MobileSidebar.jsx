"use client";

import Link from "next/link";
import Image from "next/image";
import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  usePathname,
  useRouter,
} from "next/navigation";

import { logout } from "../../redux/slices/authSlice";
import { clearTokens } from "../../services/token.service";
import { useState } from "react";

import {
  Menu,
  X,
  Bell,
} from "lucide-react";

import { menus } from "../layout/menuConfig";

export default function MobileSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);

  const role = useSelector((state) => state.auth.user?.role);

  const menuItems = menus[role] || [];
  const handleLogout = () => {
    dispatch(logout());

    clearTokens();

    setOpen(false);

    router.replace("/login");

    router.refresh();
  };

  return (
    <>
      {/* Mobile Header */}

      <div className="lg:hidden sticky top-0 z-40 h-[74px] bg-white border-b border-[#E5EAF3] px-4 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <button
            onClick={() => setOpen(true)}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100"
          >
            <Menu size={24} />
          </button>

          <div>
            <h3 className="font-bold text-[#0D3B8E]">
              COMPANY LOGO
            </h3>

            <p className="text-[11px] text-slate-500">
              Employee Portal
            </p>
          </div>

        </div>

        <div className="flex items-center gap-4">

          <div className="relative">

            <Bell
              size={20}
              className="text-[#0D3B8E]"
            />

            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] flex items-center justify-center">
              3
            </span>

          </div>

          <Image
            src="/avatar.jpg"
            alt="User"
            width={38}
            height={38}
            className="rounded-full border"
          />

        </div>

      </div>

      {/* Overlay */}

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 z-40"
        />
      )}

      {/* Drawer */}

      <aside
        className={`
          lg:hidden
          fixed
          top-0
          left-0
          z-50
          h-screen
          w-[280px]
          bg-[#0D3B8E]
          text-white
          flex
          flex-col
          transition-transform
          duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >

        {/* Logo */}

        <div className="h-[74px] shrink-0 border-b border-white/10 px-5 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <Image
              src="/logo.png"
              alt="Logo"
              width={38}
              height={38}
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

          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-lg hover:bg-white/10"
          >
            <X size={22} />
          </button>

        </div>

        {/* Menu */}

        <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 py-4">

          <nav className="space-y-2">

            {menuItems.map((item) => {

              const Icon = item.icon;

              if (item.action === "logout") {
                return (
                  <button
                    key={item.title}
                    onClick={handleLogout}
                    className="
          w-full
          flex
          items-center
          gap-3
          px-4
          py-3
          rounded-xl
          text-left
          text-white
          transition-all
          duration-300
          hover:bg-red-500/20
          hover:text-red-200
        "
                  >
                    <Icon size={18} />

                    <span className="text-sm font-medium">
                      {item.title}
                    </span>
                  </button>
                );
              }

              const active =
                pathname === item.href ||
                pathname.startsWith(item.href + "/");

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`
        flex
        items-center
        gap-3
        px-4
        py-3
        rounded-xl
        transition-all
        duration-300

        ${active
                      ? "bg-white text-[#0D3B8E] shadow-lg"
                      : "text-white hover:bg-white/10"
                    }
      `}
                >
                  <Icon size={18} />

                  <span className="text-sm font-medium">
                    {item.title}
                  </span>
                </Link>
              );
            })}

          </nav>

        </div>

      </aside>
    </>
  );
}