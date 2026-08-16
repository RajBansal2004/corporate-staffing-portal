"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { ChevronsLeft, ChevronsRight, ShieldCheck } from "lucide-react";

import SidebarSection from "./SidebarSection";
import { menus } from "./menuConfig";

import { logout } from "../../redux/slices/authSlice";
import { clearTokens } from "../../services/token.service";

export default function Sidebar({ collapsed = false, onToggleCollapse }) {

  const dispatch = useDispatch();

  const router = useRouter();

  const role =
    useSelector(
      (state) => state.auth.user?.role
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

    <aside
      className={`
      hidden
      lg:flex

      fixed

      left-0
      top-0

      z-40

      h-screen

      flex-col

      bg-[#0B1739]

      text-white

      shadow-2xl

      transition-[width]
      duration-300

      ${collapsed ? "w-[84px]" : "w-[230px]"}
      `}
    >

      {/* ========================= */}

      {/* Logo */}

      {/* ========================= */}

      <div
        className={`
        h-[78px]

        border-b

        border-white/10

        px-3

        flex

        items-center

        gap-3

        shrink-0

        ${collapsed ? "justify-center" : ""}
        `}
      >

        <div
          className="
          h-11

          w-11

          overflow-hidden

          rounded-xl

          bg-white

          shadow-md

          shrink-0
          "
        >

          <Image

            src="/logo.png"

            alt="Logo"

            width={44}

            height={44}

            className="h-full w-full object-cover"

          />

        </div>

        {!collapsed && (

          <div className="min-w-0">

            <h6
              className="
              truncate
              text-sm
              font-bold

              tracking-wide
              "
            >

              SV INFRATECH

            </h6>

            <p
              className="
              text-[10px]

              uppercase

              tracking-[1.5px]

              text-white/50
              "
            >

              Admin Panel

            </p>

          </div>

        )}

      </div>

      {/* ========================= */}

      {/* Menu */}

      {/* ========================= */}

      <div
        className={`
        flex-1

        overflow-y-auto

        ${collapsed ? "px-2" : "px-4"}

        py-5

        scrollbar-thin

        scrollbar-thumb-white/20

        scrollbar-track-transparent
        `}
      >

        {

          sections.map((section, index) => (

            <SidebarSection

              key={`${section.title}-${index}`}

              section={section}

              onLogout={handleLogout}

              collapsed={collapsed}

            />

          ))

        }

      </div>

      {/* ========================= */}

      {/* Footer */}

      {/* ========================= */}

      <div
        className="
        border-t

        border-white/10
        "
      >

        {!collapsed && (

          <div className="px-4 pt-4">

            <div className="rounded-xl bg-white/5 p-4">

              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB]/20">
                <ShieldCheck className="h-5 w-5 text-[#3B82F6]" strokeWidth={2} />
              </div>

              <p className="text-[13px] font-semibold text-white">
                Secure. Reliable. Scalable.
              </p>

              <p className="mt-1 text-[11px] leading-relaxed text-white/50">
                Your data is protected with enterprise grade security.
              </p>

              <button
                type="button"
                className="mt-3 w-full rounded-lg bg-white/10 py-2 text-[12px] font-medium text-white transition-colors hover:bg-white/15"
              >
                View Security
              </button>

            </div>

          </div>

        )}

        <button
          type="button"
          onClick={onToggleCollapse}
          title={collapsed ? "Expand Menu" : "Collapse Menu"}
          className="
          flex

          w-full

          items-center

          gap-2

          px-5

          py-3.5

          text-xs

          font-semibold

          text-white/60

          transition

          hover:bg-white/5

          hover:text-white
          "
        >

          {collapsed ? (
            <ChevronsRight size={16} className="mx-auto" />
          ) : (
            <>
              <ChevronsLeft size={16} />
              Collapse Menu
            </>
          )}

        </button>

      </div>

    </aside>

  );

}