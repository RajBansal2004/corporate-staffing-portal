"use client";

import { Search, ChevronDown } from "lucide-react";

export default function DataFilters({
  filters = [],
  searchPlaceholder = "Search...",
  searchValue = "",
  onSearch = () => {},
}) {
  return (
    <div
      className="
      bg-white
      rounded-2xl
      border
      border-[#E7EDF6]
      shadow-sm
      p-5
      "
    >
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

        {/* Dynamic Filters */}

        {filters.map((filter, index) => (
          <div
            key={index}
            className="relative"
          >
            <select
              value={filter.value || ""}
              onChange={(e) =>
                filter.onChange(e.target.value)
              }
              className="
              w-full
              h-12
              rounded-xl
              border
              border-[#E4E7EC]
              bg-white
              px-4
              pr-11
              appearance-none
              text-sm
              outline-none
              transition-all
              hover:border-[#0D3B8E]
              focus:border-[#0D3B8E]
              focus:ring-4
              focus:ring-[#0D3B8E]/10
              "
            >
              <option value="">
                {filter.placeholder}
              </option>

              {filter.options.map((option) => (
                <option
                  key={option}
                  value={option}
                >
                  {option}
                </option>
              ))}
            </select>

            <ChevronDown
              size={18}
              className="
              absolute
              right-4
              top-1/2
              -translate-y-1/2
              text-slate-400
              pointer-events-none
              "
            />
          </div>
        ))}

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
            value={searchValue}
            onChange={(e) =>
              onSearch(e.target.value)
            }
            placeholder={searchPlaceholder}
            className="
            w-full
            h-12
            rounded-xl
            border
            border-[#E4E7EC]
            pl-11
            pr-4
            text-sm
            outline-none
            transition-all
            hover:border-[#0D3B8E]
            focus:border-[#0D3B8E]
            focus:ring-4
            focus:ring-[#0D3B8E]/10
            "
          />
        </div>

      </div>
    </div>
  );
}