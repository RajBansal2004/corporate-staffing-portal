"use client";

import { Download, Wallet } from "lucide-react";

export default function PayrollReportHeader({

    onExport

}) {

    return (

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                <div>

                    <div className="flex items-center gap-3">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#EEF4FF] to-[#DCE8FF]">

                            <Wallet className="h-6 w-6 text-[#0D3B8E]"/>

                        </div>

                        <div>

                            <h1 className="text-2xl font-bold text-slate-800">

                                Payroll Report

                            </h1>

                            <p className="text-sm text-slate-500">

                                Payroll summary with export support

                            </p>

                        </div>

                    </div>

                </div>

                <button

                    onClick={onExport}

                    className="inline-flex items-center gap-2 rounded-xl bg-[#0D3B8E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#082F74]"

                >

                    <Download size={18}/>

                    Export Excel

                </button>

            </div>

        </div>

    );

}