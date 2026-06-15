"use client";

import Image from "next/image";
import { Bell } from "lucide-react";

export default function DashboardHeader() {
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
      <div />

      <div className="flex items-center gap-6">
        <button className="relative">
          <Bell
            size={22}
            className="text-[#0B2A66]"
          />

          <span
            className="
            absolute
            -top-1
            -right-1
            h-5
            w-5
            rounded-full
            bg-red-500
            text-white
            text-[10px]
            flex
            items-center
            justify-center
            "
          >
            3
          </span>
        </button>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <h4
              className="
              font-semibold
              text-[#0B2A66]
              text-sm
              "
            >
              John Doe
            </h4>

            <p
              className="
              text-xs
              text-gray-500
              "
            >
              Employee
            </p>
          </div>

          <Image
            src="/team.jpg"
            alt=""
            width={42}
            height={42}
            className="rounded-full"
          />
        </div>
      </div>
    </header>
  );
}