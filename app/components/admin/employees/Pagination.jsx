"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination() {
  return (
    <div
      className="
      border-t
      border-[#EEF2F7]
      bg-[#FCFDFE]
      px-6
      py-5
      "
    >
      <div
        className="
        flex
        flex-col
        md:flex-row
        items-center
        justify-between
        gap-5
        "
      >
        {/* Left */}

        <div>
          <p className="text-sm text-slate-500">
            Showing
            <span className="font-semibold text-[#0D3B8E] mx-2">
              1 - 5
            </span>
            of
            <span className="font-semibold text-[#0D3B8E] mx-2">
              650
            </span>
            Employees
          </p>
        </div>

        {/* Right */}

        <div className="flex items-center gap-2">

          {/* Previous */}

          <button
            className="
            w-10
            h-10
            rounded-xl
            bg-white
            border
            border-[#E5EAF3]
            flex
            items-center
            justify-center
            text-slate-600
            hover:bg-[#EEF4FF]
            hover:text-[#0D3B8E]
            transition-all
            "
          >
            <ChevronLeft size={18} />
          </button>

          {/* Pages */}

          {[1, 2, 3, 4].map((page) => (
            <button
              key={page}
              className={`
              w-10
              h-10
              rounded-xl
              text-sm
              font-semibold
              transition-all
              ${
                page === 1
                  ? "bg-[#0D3B8E] text-white shadow-lg shadow-blue-200"
                  : "bg-white border border-[#E5EAF3] text-slate-700 hover:bg-[#EEF4FF] hover:text-[#0D3B8E]"
              }
              `}
            >
              {page}
            </button>
          ))}

          {/* Dots */}

          <span className="px-1 text-slate-400 font-bold">
            ...
          </span>

          <button
            className="
            w-10
            h-10
            rounded-xl
            bg-white
            border
            border-[#E5EAF3]
            text-slate-700
            hover:bg-[#EEF4FF]
            hover:text-[#0D3B8E]
            transition-all
            "
          >
            20
          </button>

          {/* Next */}

          <button
            className="
            w-10
            h-10
            rounded-xl
            bg-white
            border
            border-[#E5EAF3]
            flex
            items-center
            justify-center
            text-slate-600
            hover:bg-[#0D3B8E]
            hover:text-white
            transition-all
            "
          >
            <ChevronRight size={18} />
          </button>

        </div>
      </div>
    </div>
  );
}