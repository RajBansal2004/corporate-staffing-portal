"use client";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  totalRecords = 0,
  perPage = 10,
  onPageChange = () => {},
  label = "Records",
}) {
  const start =
    totalRecords === 0
      ? 0
      : (currentPage - 1) * perPage + 1;

  const end = Math.min(
    currentPage * perPage,
    totalRecords
  );

  const pages = [];

  for (
    let i = 1;
    i <= totalPages;
    i++
  ) {
    pages.push(i);
  }

  return (
    <div
      className="
      bg-white
      rounded-3xl
      border
      border-slate-200/70
      shadow-[0_2px_16px_rgba(15,23,42,0.04)]
      px-6
      py-5
      "
    >
      <div
        className="
        flex
        flex-col
        lg:flex-row
        items-center
        justify-between
        gap-5
        "
      >
        {/* Left */}

        <div className="text-sm text-slate-500">

          Showing

          <span className="mx-2 font-semibold text-[#0D3B8E]">
            {start}-{end}
          </span>

          of

          <span className="mx-2 font-semibold text-[#0D3B8E]">
            {totalRecords}
          </span>

          {label}

        </div>

        {/* Right */}

        <div className="flex items-center gap-2 flex-wrap">

          {/* Previous */}

          <button
            disabled={currentPage === 1}
            onClick={() =>
              onPageChange(currentPage - 1)
            }
            className="
            w-10
            h-10
            rounded-xl
            border
            border-[#E5EAF3]
            bg-white
            flex
            items-center
            justify-center
            transition

            disabled:opacity-40
            disabled:cursor-not-allowed

            hover:bg-[#EEF4FF]
            hover:text-[#0D3B8E]
            "
          >
            <ChevronLeft size={18} />
          </button>

          {/* Pages */}

          {pages.map((page) => (

            <button
              key={page}
              onClick={() =>
                onPageChange(page)
              }
              className={`
              w-10
              h-10
              rounded-xl
              text-sm
              font-semibold
              transition-all

              ${
                currentPage === page
                  ? "bg-[#0D3B8E] text-white shadow-lg shadow-blue-200"
                  : "bg-white border border-[#E5EAF3] text-slate-700 hover:bg-[#EEF4FF] hover:text-[#0D3B8E]"
              }
              `}
            >
              {page}
            </button>

          ))}

          {/* Next */}

          <button
            disabled={
              currentPage === totalPages
            }
            onClick={() =>
              onPageChange(currentPage + 1)
            }
            className="
            w-10
            h-10
            rounded-xl
            border
            border-[#E5EAF3]
            bg-white
            flex
            items-center
            justify-center
            transition

            disabled:opacity-40
            disabled:cursor-not-allowed

            hover:bg-[#0D3B8E]
            hover:text-white
            "
          >
            <ChevronRight size={18} />
          </button>

        </div>

      </div>

    </div>
  );
}