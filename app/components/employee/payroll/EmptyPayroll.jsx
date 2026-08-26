"use client";

import { WalletCards } from "lucide-react";

export default function EmptyPayroll() {
    return (
        <div className="bg-white rounded-2xl sm:rounded-[20px] border border-dashed border-slate-300 p-8 sm:p-12 text-center shadow-xs flex flex-col items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EEF4FF] border border-blue-100 text-[#0D3B8E] shadow-2xs mx-auto">
                <WalletCards
                    size={32}
                    className="text-[#0D3B8E]"
                />
            </div>

            <h2 className="mt-5 text-xl font-bold text-[#072352] tracking-tight">
                No Payroll Found
            </h2>

            <p className="mt-1.5 text-xs sm:text-sm text-slate-500 font-medium max-w-md mx-auto leading-relaxed">
                Your payroll history will appear here once your salary is processed by the HR department.
            </p>
        </div>
    );
}