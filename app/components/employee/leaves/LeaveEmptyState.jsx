"use client";

import { CalendarX2 } from "lucide-react";

export default function LeaveEmptyState({
    title = "No Leave Requests Found",
    description = "There are no leave requests matching your current filters. Try changing your search or filters.",
}) {
    return (
        <div className="flex flex-col items-center justify-center px-6 py-12 sm:py-16">
            {/* Icon */}
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EEF4FF] border border-blue-100 text-[#0D3B8E] shadow-2xs">
                <CalendarX2
                    size={30}
                    className="text-[#0D3B8E]"
                />
            </div>

            {/* Title */}
            <h3 className="mt-5 text-xl sm:text-2xl font-extrabold text-[#072352] tracking-tight">
                {title}
            </h3>

            {/* Description */}
            <p className="mt-2 max-w-md text-center text-xs sm:text-sm leading-relaxed text-slate-500 font-medium">
                {description}
            </p>

            {/* Decorative Dots */}
            <div className="mt-6 flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-blue-200" />
                <span className="h-2 w-2 rounded-full bg-blue-300" />
                <span className="h-2 w-2 rounded-full bg-[#0D3B8E]" />
            </div>
        </div>
    );
}