"use client";

import { useState } from "react";
import {
  Menu,
  X,
} from "lucide-react";

import SidebarSection from "./SidebarSection";
import { menus } from "./menuConfig";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  useRouter,
} from "next/navigation";

import {
  logout,
} from "../../redux/slices/authSlice";

import {
  clearTokens,
} from "../../services/token.service";

export default function MobileSidebar() {

  const [open, setOpen] =
    useState(false);

  const dispatch =
    useDispatch();

  const router =
    useRouter();

  const role =
    useSelector(
      state => state.auth.user?.role
    ) || "admin";

  const sections =
    menus[role] || [];

  const handleLogout = () => {

    dispatch(logout());

    clearTokens();

    router.replace("/login");

    router.refresh();

  };

  return (
    <>

      {/* Mobile Header */}

      <div
        className="
        lg:hidden

        fixed

        top-0
        left-0
        right-0

        z-50

        h-16

        bg-white

        border-b

        flex

        items-center

        justify-between

        px-4
        "
      >



        <div className="flex items-center gap-3">

          <div
            className="
      w-11
      h-11
      rounded-full
      overflow-hidden
      bg-white
      border-2
      border-[#0D3B8E]
      shadow-sm
      flex
      items-center
      justify-center
    "
          >
            <img
              src="/logo.png"
              alt="SV Infratech"
              className="w-full h-full object-cover"
            />
          </div>

          <div>

            <h2 className="text-lg font-bold leading-none text-[#0D3B8E]">
              SV INFRATECH
            </h2>

            <p className="mt-1 text-[10px] uppercase tracking-[1.8px] text-slate-500">
              SERVICES PRIVATE LIMITED
            </p>

          </div>

        </div>

        <button
          onClick={() => setOpen(true)}
          className="
    flex
    h-10
    w-10
    items-center
    justify-center
    rounded-lg
    hover:bg-slate-100
    transition
  "
        >
          <Menu
            size={24}
            className="text-[#0D3B8E]"
          />
        </button>

      </div>

      {/* Overlay */}

      {open && (

        <div
          onClick={() =>
            setOpen(false)
          }
          className="
          fixed

          inset-0

          z-50

          bg-black/50
          "
        />

      )}

      {/* Drawer */}

      <aside
        className={`
        fixed

        top-0
        left-0

        z-[60]

        h-screen

        w-[290px]

        bg-[#0D3B8E]

        text-white

        transition-all

        duration-300

        ${open
            ? "translate-x-0"
            : "-translate-x-full"
          }
        `}
      >

        {/* Header */}

        <div
          className="
          h-16

          flex

          items-center

          justify-between

          px-5

          border-b

          border-white/10
          "
        >

          <div className="flex items-center gap-3">

            <div
              className="
      w-10
      h-10
      rounded-full
      overflow-hidden
      bg-white
      p-1
    "
            >
              <img
                src="/logo.png"
                alt="SV Infratech"
                className="w-full h-full object-cover"
              />
            </div>

            <div>

              <h2 className="text-sm font-bold">
                SV INFRATECH
              </h2>

              <p className="text-[9px] uppercase tracking-wider text-white/70">
                SERVICES PVT. LTD.
              </p>

            </div>

          </div>

          <button
            onClick={() =>
              setOpen(false)
            }
          >
            <X size={22} />
          </button>

        </div>

        {/* Menu */}

        <div
          className="
          h-[calc(100vh-64px)]

          overflow-y-auto

          p-4
          "
        >

          {

            sections.map((section, index) => (

              <SidebarSection

                key={index}

                section={section}
                onNavigate={() => setOpen(false)}
                onLogout={handleLogout}

              />

            ))

          }

        </div>

      </aside>

    </>
  );

}