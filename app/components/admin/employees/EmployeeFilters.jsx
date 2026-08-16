"use client";

import { Search, ChevronDown } from "lucide-react";

export default function EmployeeFilters() {
  return (
    <div
      className="
      bg-white
      backdrop-blur-md
      rounded-2xl
      "
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">

        {/* Department */}

        <div className="relative">

          <select
            className="
            w-full
            h-12
            rounded-xl
            border
            border-[#E5EAF3]
            bg-[#FCFDFF]
            px-4
            pr-10
            appearance-none
            text-[15px]
            text-[#344054]
            outline-none
            transition-all
            duration-200
            hover:border-[#2563EB]
            focus:border-[#2563EB]
            focus:ring-2
            focus:ring-[#2563EB]/10
            "
          >
            <option>All Departments</option>
            <option>HR Department</option>
            <option>Accounts</option>
            <option>Security</option>
            <option>Administration</option>
          </select>

          <ChevronDown
            size={18}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />

        </div>

        {/* Location */}

        <div className="relative">

          <select
            className="
            w-full
            h-12
            rounded-xl
            border
            border-[#E5EAF3]
            bg-[#FCFDFF]
            px-4
            pr-10
            appearance-none
            text-[15px]
            text-[#344054]
            outline-none
            transition-all
            duration-200
            hover:border-[#2563EB]
            focus:border-[#2563EB]
            focus:ring-4
            focus:ring-[#2563EB]/10
            "
          >
            <option>All Locations</option>
            <option>Noida</option>
            <option>Delhi</option>
            <option>Mumbai</option>
            <option>Lucknow</option>
          </select>

          <ChevronDown
            size={18}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />

        </div>

        {/* Status */}

        <div className="relative">

          <select
            className="
            w-full
            h-12
            rounded-xl
            border
            border-[#E5EAF3]
            bg-[#FCFDFF]
            px-4
            pr-10
            appearance-none
            text-[15px]
            text-[#344054]
            outline-none
            transition-all
            duration-200
            hover:border-[#2563EB]
            focus:border-[#2563EB]
            focus:ring-4
            focus:ring-[#2563EB]/10
            "
          >
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <ChevronDown
            size={18}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />

        </div>

        {/* Search */}

        <div className="relative">

          <Search
            size={18}
            className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-slate-400
            "
          />

          <input
            type="text"
            placeholder="Search employee..."
            className="
            w-full
            h-12
            rounded-xl
            border
            border-[#E5EAF3]
            bg-[#FCFDFF]
            pl-11
            pr-4
            text-[15px]
            text-[#344054]
            placeholder:text-slate-400
            outline-none
            transition-all
            duration-200
            hover:border-[#2563EB]
            focus:border-[#2563EB]
            focus:ring-4
            focus:ring-[#2563EB]/10
            "
          />

        </div>

      </div>
    </div>
  );
}