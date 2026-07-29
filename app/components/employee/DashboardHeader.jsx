"use client";

import Image from "next/image";
import { useSelector } from "react-redux";
import {
  Bell,
  Search,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

export default function DashboardHeader() {
  const user = useSelector((state) => state.auth.user);
  const [imageError, setImageError] = useState(false);

  const initial = (user?.name || "U")
    .charAt(0)
    .toUpperCase();
  const notificationCount = useSelector(
    (state) => state.notification?.unreadCount || 0
  );
  return (
    <header
      className="
      bg-white
      h-[74px]
      border-b
      border-[#E5EAF3]
      px-6
      flex
      items-center
      justify-between
      "
    >
      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div className="relative">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search anything..."
            className="
            w-full
            h-11
            rounded-xl
            border
            border-[#E5EAF3]
            bg-[#FAFBFD]
            pl-11
            pr-4
            text-sm
            outline-none
            focus:border-[#0A4BAF]
            focus:ring-4
            focus:ring-[#0A4BAF]/10
            "
          />

        </div>
      </div>

      <div className="flex items-center gap-6 ml-8">
        <button className="relative">

          <Bell
            size={22}
            className="text-[#0B2A66]"
          />

          {notificationCount > 0 && (
            <span
              className="
                absolute
                -top-1
                -right-1
                flex
                h-5
                min-w-[20px]
                items-center
                justify-center
                rounded-full
                bg-red-500
                px-1
                text-[10px]
                font-semibold
                text-white
            "
            >
              {notificationCount > 99 ? "99+" : notificationCount}
            </span>
          )}

        </button>
        <div className="h-10 w-px bg-[#E5EAF3]" />

        <button className="flex items-center gap-3">

          <div className="relative">

            {user?.profileImage && !imageError ? (

              <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-[#E5EAF3]">

                <Image
                  src={user.profileImage}
                  alt="profile"
                  width={48}
                  height={48}
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />

              </div>

            ) : (

              <div
                className="
                flex
                h-12
                w-12
                items-center
                justify-center
                overflow-hidden
                rounded-full
                border-2
                border-[#E5EAF3]
                bg-gradient-to-br
                from-[#0D3B8E]
                to-[#2563EB]
                text-lg
                font-bold
                text-white
                select-none
            "
              >
                {initial}
              </div>

            )}

            <span
              className="
            absolute
            bottom-0
            right-0
            h-3.5
            w-3.5
            rounded-full
            border-2
            border-white
            bg-green-500
        "
            />

          </div>

          <div className="text-left">

            <h4 className="font-semibold text-[#0B2A66] text-sm">
              {user?.name || "John Doe"}
            </h4>

            <p className="text-xs text-gray-500 capitalize">
              {user?.role || "Employee"}
            </p>

          </div>

          <ChevronDown
            size={18}
            className="text-gray-500"
          />

        </button>

      </div>
    </header>
  );
}