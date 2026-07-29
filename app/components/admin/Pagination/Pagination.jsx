"use client";

import {
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
} from "lucide-react";

import { generatePagination, DOTS } from "./pagination.utils";

export default function Pagination({
    currentPage = 1,
    totalPages = 1,
    totalRecords = 0,
    perPage = 10,
    label = "Records",

    onPageChange = () => { },
}) {
    // -----------------------------------
    // Calculations
    // -----------------------------------

    const start =
        totalRecords === 0
            ? 0
            : (currentPage - 1) * perPage + 1;

    const end = Math.min(
        currentPage * perPage,
        totalRecords
    );

    const pages = generatePagination(
        currentPage,
        totalPages
    );

    // -----------------------------------
    // Reusable Button
    // -----------------------------------

   const Button = ({
    children,
    active = false,
    disabled = false,
    onClick,
    ariaLabel,
}) => (
    <button
        type="button"
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={onClick}
        className={`
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            border
            text-sm
            transition-all
            duration-200

            ${
                active
                    ? `
                        border-[#0D3B8E]
                        bg-[#0D3B8E]
                        text-white
                        shadow-lg
                        shadow-blue-200
                    `
                    : `
                        border-slate-200
                        bg-white
                        text-slate-600
                        hover:border-[#0D3B8E]
                        hover:bg-[#EEF4FF]
                        hover:text-[#0D3B8E]
                    `
            }

            disabled:pointer-events-none
            disabled:opacity-40
        `}
    >
        {children}
    </button>
);

  return (
    <div className="rounded-b-3xl border-t border-slate-200 bg-white px-6 py-5">

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

            {/* Left */}

            <div>

                <p className="text-sm text-slate-500">

                    Showing

                    <span className="mx-2 font-semibold text-[#0D3B8E]">
                        {start}-{end}
                    </span>

                    of

                    <span className="mx-2 font-semibold text-[#0D3B8E]">
                        {totalRecords}
                    </span>

                    {label}

                </p>

                <p className="mt-1 text-xs text-slate-400">
                    Page {currentPage} of {totalPages}
                </p>

            </div>

            {/* Pagination */}

            <div className="flex items-center justify-center gap-2 flex-wrap">

                {/* First */}

                <Button
                    ariaLabel="First"
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(1)}
                >
                    <ChevronsLeft size={18} />
                </Button>

                {/* Prev */}

                <Button
                    ariaLabel="Previous"
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(currentPage - 1)}
                >
                    <ChevronLeft size={18} />
                </Button>

                {/* Desktop Numbers */}

                <div className="hidden md:flex items-center gap-2">

                    {pages.map((page, index) => {

                        if (page === DOTS) {

                            return (

                                <div
                                    key={index}
                                    className="flex h-10 w-8 items-center justify-center text-slate-400 font-semibold"
                                >
                                    ...
                                </div>

                            );

                        }

                        return (

                            <Button
                                key={page}
                                active={page === currentPage}
                                ariaLabel={`Page ${page}`}
                                onClick={() => onPageChange(page)}
                            >
                                {page}
                            </Button>

                        );

                    })}

                </div>

                {/* Mobile Current Page */}

                <div className="flex md:hidden items-center justify-center rounded-full bg-[#0D3B8E] px-4 h-10 text-sm font-semibold text-white shadow-md">

                    {currentPage} / {totalPages}

                </div>

                {/* Next */}

                <Button
                    ariaLabel="Next"
                    disabled={currentPage === totalPages}
                    onClick={() => onPageChange(currentPage + 1)}
                >
                    <ChevronRight size={18} />
                </Button>

                {/* Last */}

                <Button
                    ariaLabel="Last"
                    disabled={currentPage === totalPages}
                    onClick={() => onPageChange(totalPages)}
                >
                    <ChevronsRight size={18} />
                </Button>

            </div>

        </div>

    </div>
);
}