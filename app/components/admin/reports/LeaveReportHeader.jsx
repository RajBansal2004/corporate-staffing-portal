"use client";

import { Download, FileSpreadsheet } from "lucide-react";

export default function LeaveReportHeader({

    onExport

}) {

    return (

        <div
            className="
                flex
                flex-col
                gap-4
                rounded-xl
                border
                border-slate-200
                bg-white
                p-6
                shadow-sm

                lg:flex-row
                lg:items-center
                lg:justify-between
            "
        >

            <div className="flex items-center gap-4">

                <div
                    className="
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-xl
                        bg-red-100
                    "
                >

                    <FileSpreadsheet

                        size={28}

                        className="text-red-600"

                    />

                </div>

                <div>

                    <h1
                        className="
                            text-2xl
                            font-bold
                            tracking-tight
                            text-slate-800
                        "
                    >

                        Leave Report

                    </h1>

                    <p
                        className="
                            mt-1
                            text-sm
                            text-slate-500
                        "
                    >

                        Employee Leave Summary & Analytics

                    </p>

                </div>

            </div>

            <button

                onClick={onExport}

                className="
                    inline-flex
                    items-center
                    justify-center
                    gap-2
                    rounded-lg
                    bg-emerald-600
                    px-5
                    py-3
                    text-sm
                    font-semibold
                    text-white
                    transition-all
                    duration-200

                    hover:bg-emerald-700
                    hover:shadow-lg

                    active:scale-95
                "

            >

                <Download size={18} />

                Export Excel

            </button>

        </div>

    );

}