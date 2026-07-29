"use client";

import { Search, X } from "lucide-react";

export default function SiteSearch({
  value,
  onChange,
  status = "",
  onStatusChange = () => {},
}) {
  return (
    <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

      {/* Search */}

      <div className="relative w-full lg:max-w-md">

        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search site, code, contact or city..."
          className="
            h-11
            w-full
            rounded-xl
            border
            border-slate-200
            bg-white
            pl-11
            pr-10
            text-sm
            outline-none
            transition
            focus:border-[#0D3B8E]
            focus:ring-4
            focus:ring-blue-100
          "
        />

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="
              absolute
              right-3
              top-1/2
              -translate-y-1/2
              text-slate-400
              hover:text-red-500
            "
          >
            <X size={16} />
          </button>
        )}

      </div>

      {/* Status */}

      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="
          h-11
          rounded-xl
          border
          border-slate-200
          bg-white
          px-4
          text-sm
          outline-none
          focus:border-[#0D3B8E]
          focus:ring-4
          focus:ring-blue-100
        "
      >
        <option value="">All Status</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
        <option value="Closed">Closed</option>
      </select>

    </div>
  );
}