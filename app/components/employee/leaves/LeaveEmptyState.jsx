"use client";

import { CalendarX2 } from "lucide-react";

export default function LeaveEmptyState({
    title = "No Leave Requests Found",
    description = "There are no leave requests matching your current filters. Try changing your search or filters.",
}) {
    return (
        <div className="flex flex-col items-center justify-center px-6 py-20">

            {/* Icon */}

            <div
                className="
                    flex
                    h-24
                    w-24
                    items-center
                    justify-center
                    rounded-full
                    bg-[#EEF4FF]
                    ring-8
                    ring-blue-50
                "
            >
                <CalendarX2
                    size={42}
                    className="text-[#0D3B8E]"
                />
            </div>

            {/* Title */}

            <h3 className="mt-8 text-2xl font-bold text-slate-800">
                {title}
            </h3>

            {/* Description */}

            <p className="mt-3 max-w-md text-center text-sm leading-6 text-slate-500">
                {description}
            </p>

            {/* Decorative Dots */}

            <div className="mt-10 flex gap-2">

                <span className="h-2.5 w-2.5 rounded-full bg-blue-200"></span>

                <span className="h-2.5 w-2.5 rounded-full bg-blue-300"></span>

                <span className="h-2.5 w-2.5 rounded-full bg-[#0D3B8E]"></span>

            </div>

        </div>
    );
}