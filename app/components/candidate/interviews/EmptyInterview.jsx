"use client";

import {

    CalendarSearch

} from "lucide-react";

export default function EmptyInterview(){

    return(

        <div
            className="
                rounded-2xl
                border
                border-slate-200/80
                bg-white
                p-12
                sm:p-16
                text-center
                shadow-xs
            "
        >
            <div
                className="
                    mx-auto
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-[#EEF4FF]
                    border
                    border-[#0D3B8E]/15
                    text-[#0D3B8E]
                    shadow-2xs
                "
            >
                <CalendarSearch
                    size={32}
                    className="text-[#0D3B8E]"
                />
            </div>

            <h2 className="mt-5 text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                No Interviews Scheduled
            </h2>

            <p className="mx-auto mt-2 max-w-md text-xs sm:text-sm text-slate-500 font-medium">
                Once HR schedules your interview, it will appear here instantly.
            </p>
        </div>

    );

}