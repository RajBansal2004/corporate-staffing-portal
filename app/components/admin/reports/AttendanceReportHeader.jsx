"use client";

import { CalendarCheck2, FileSpreadsheet } from "lucide-react";

export default function AttendanceReportHeader({

    onExport,

}) {

    return (

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="flex items-center justify-between px-6 py-5">

                <div className="flex items-center gap-4">

                    <div
                        className="
                            flex
                            h-14
                            w-14
                            items-center
                            justify-center
                            rounded-2xl
                            bg-emerald-100
                        "
                    >

                        <CalendarCheck2

                            size={28}

                            className="text-emerald-600"

                        />

                    </div>

                    <div>

                        <h1
                            className="
                                text-2xl
                                font-bold
                                text-slate-800
                            "
                        >
                            Attendance Report
                        </h1>

                        <p
                            className="
                                mt-1
                                text-sm
                                text-slate-500
                            "
                        >
                            View, filter and export employee attendance records.
                        </p>

                    </div>

                </div>

                <button

                    onClick={onExport}

                    className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-xl
                        bg-emerald-600
                        px-5
                        py-3
                        text-sm
                        font-semibold
                        text-white
                        transition-all
                        duration-300
                        hover:bg-emerald-700
                    "

                >

                    <FileSpreadsheet size={18} />

                    Export Excel

                </button>

            </div>

        </div>

    );

}