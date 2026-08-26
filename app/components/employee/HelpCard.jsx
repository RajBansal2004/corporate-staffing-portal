"use client";

import { Headphones } from "lucide-react";

export default function HelpCard({ employee }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs h-full flex flex-col items-center justify-center text-center">
      {/* 1. Headset Icon Container (Centered Top) */}
      <div className="flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-full bg-[#EEF4FF] border border-[#0D3B8E]/15 text-[#0D3B8E] shadow-2xs">
        <Headphones size={24} className="text-[#0D3B8E]" />
      </div>

      {/* 2. Heading */}
      <h2 className="mt-3.5 text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-tight">
        Need Help?
      </h2>

      {/* 3. Description */}
      <p className="mt-1.5 text-xs sm:text-[13px] text-slate-500 font-normal max-w-[240px] leading-relaxed">
        Raise a request to HR or IT Support.
      </p>

      {/* 4. Raise Request Button (Centered Bottom) */}
      <button
        type="button"
        className="
          mt-4
          inline-flex
          items-center
          justify-center
          rounded-xl
          bg-[#0D3B8E]
          hover:bg-[#092B6B]
          px-5
          py-2.5
          text-xs
          sm:text-sm
          font-semibold
          text-white
          shadow-2xs
          hover:shadow-md
          transition-all
          duration-200
        "
      >
        Raise Request
      </button>
    </div>
  );
}