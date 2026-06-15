"use client";

import { Headphones } from "lucide-react";

export default function HelpCard() {
  return (
    <div
      className="
      bg-[#EEF4FF]
      border
      border-[#D8E6FF]
      rounded-2xl
      p-5
      flex
      flex-col
      md:flex-row
      items-center
      justify-between
      gap-4
      "
    >
      <div className="flex items-center gap-4">
        <Headphones
          size={42}
          className="text-[#0A4BAF]"
        />

        <div>
          <h3 className="font-bold text-[#0B2A66]">
            Need Help?
          </h3>

          <p className="text-sm text-gray-600">
            Raise a request to HR or IT Support.
          </p>
        </div>
      </div>

      <button
        className="
        bg-[#0A4BAF]
        text-white
        px-5
        py-3
        rounded-xl
        text-sm
        font-medium
        "
      >
        Raise Request
      </button>
    </div>
  );
}