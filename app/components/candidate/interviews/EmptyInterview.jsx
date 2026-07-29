"use client";

import {

    CalendarSearch

} from "lucide-react";

export default function EmptyInterview(){

    return(

        <div
            className="
            rounded-3xl
            border
            border-dashed
            border-slate-300
            bg-white
            py-24
            text-center
        "
        >

            <CalendarSearch

                size={70}

                className="
                mx-auto
                text-slate-400
            "

            />

            <h2 className="mt-6 text-2xl font-bold">

                No Interviews Scheduled

            </h2>

            <p className="mt-3 text-slate-500">

                Once HR schedules your interview,
                it will appear here instantly.

            </p>

        </div>

    );

}