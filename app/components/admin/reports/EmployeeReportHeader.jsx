"use client";

import { FileSpreadsheet, Users } from "lucide-react";

export default function EmployeeReportHeader({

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
                            bg-gradient-to-br
                            from-[#EEF4FF]
                            to-[#DCE8FF]
                        "
                    >

                        <Users
                            size={28}
                            className="text-[#0D3B8E]"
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
                            Employee Report
                        </h1>

                        <p
                            className="
                                mt-1
                                text-sm
                                text-slate-500
                            "
                        >
                            View, filter and export employee records.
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