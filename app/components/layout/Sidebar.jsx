"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";

import SidebarSection from "./SidebarSection";
import { menus } from "./menuConfig";

import { logout } from "../../redux/slices/authSlice";
import { clearTokens } from "../../services/token.service";

export default function Sidebar() {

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
      className="
      hidden
      lg:flex

      fixed

      left-0
      top-0

      z-40

      h-screen

      w-[230px]

      flex-col

      bg-[#0D3B8E]

      text-white

      shadow-2xl
      "
    >

      {/* ========================= */}

      {/* Logo */}

      {/* ========================= */}

      <div
        className="
        h-[78px]

        border-b

        border-white/10

        px-3

        flex

        items-center

        gap-3

        shrink-0
        "
      >

        <div
          className="
          h-12

          w-12

          overflow-hidden

          rounded-full

          bg-white

          shadow-md

          shrink-0
          "
        >

          <Image

            src="/logo.png"

            alt="Logo"

            width={48}

            height={48}

            className="h-full w-full object-cover"

          />

        </div>

        <div>

          <h6
            className="
            text-base
            text-sm
            font-bold

            tracking-wide
            "
          >

            Corporate Staffing

          </h6>

          <p
            className="
            text-xs

            text-white/70
            "
          >

            HRMS Portal

          </p>

        </div>

      </div>

      {/* ========================= */}

      {/* Menu */}

      {/* ========================= */}

      <div
        className="
        flex-1

        overflow-y-auto

        px-4

        py-5

        scrollbar-thin

        scrollbar-thumb-white/20

        scrollbar-track-transparent
        "
      >

        {

          sections.map((section, index) => (

            <SidebarSection

              key={`${section.title}-${index}`}

              section={section}

              onLogout={handleLogout}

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

        p-5

        text-center
        "
      >

        <p
          className="
          text-[11px]

          text-white/50
          "
        >

          Corporate Staffing Portal

        </p>

        <p
          className="
          mt-1

          text-[10px]

          text-white/35
          "
        >

          Version 1.0

        </p>

      </div>

    </aside>

  );

}