"use client";

import { ShieldCheck } from "lucide-react";

export default function SystemStatus() {

    const today = new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });

    const rows = [
        { label: "Website", value: "Live", tone: "text-emerald-600" },
        { label: "API Status", value: "Operational", tone: "text-emerald-600" },
        { label: "Database", value: "Connected", tone: "text-emerald-600" },
        { label: "Last Sync", value: today, tone: "text-slate-600" },
    ];

    return (
        <div
            className="
                rounded-3xl
                border
                border-slate-200/70
                bg-white
                p-6
                shadow-[0_2px_16px_rgba(15,23,42,0.04)]
                transition-shadow
                duration-300
                hover:shadow-[0_16px_32px_-12px_rgba(13,59,142,0.14)]
            "
        >
            <div className="mb-4 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#EEF4FF] to-[#DCE8FF]">
                    <ShieldCheck size={16} className="text-[#0D3B8E]" />
                </div>
                <h3 className="truncate text-[15px] font-bold tracking-tight text-slate-900">
                    System Status
                </h3>
            </div>

            <div className="space-y-3">
                {rows.map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-2 text-sm">
                        <span className="text-slate-500">{row.label}</span>
                        <span className={`flex items-center gap-1.5 font-semibold ${row.tone}`}>
                            {row.tone.includes("emerald") && (
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            )}
                            {row.value}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
