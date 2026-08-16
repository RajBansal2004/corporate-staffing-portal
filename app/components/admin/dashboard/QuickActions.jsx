"use client";

import Link from "next/link";
import { UserPlus, Briefcase, CalendarPlus, FileBarChart, ChevronRight } from "lucide-react";

const ACTIONS = [
    { label: "Add Employee", href: "/admin/employees/create", icon: UserPlus, tint: "bg-gradient-to-br from-sky-400 to-blue-500 text-white" },
    { label: "Create Job", href: "/admin/jobs", icon: Briefcase, tint: "bg-gradient-to-br from-emerald-400 to-green-500 text-white" },
    { label: "Schedule Interview", href: "/admin/interviews", icon: CalendarPlus, tint: "bg-gradient-to-br from-amber-400 to-orange-500 text-white" },
    { label: "Generate Report", href: "/admin/reports/employees", icon: FileBarChart, tint: "bg-gradient-to-br from-indigo-500 to-purple-500 text-white" },
];

function QuickActionsContent() {
    return (
        <>
            <h3 className="mb-4 truncate text-[15px] font-bold tracking-tight text-slate-900">
                Quick Actions
            </h3>

            <div className="flex flex-1 flex-col justify-between gap-2">
                {ACTIONS.map((action) => {
                    const Icon = action.icon;
                    return (
                        <Link
                            key={action.label}
                            href={action.href}
                            className="flex w-full items-center gap-3 rounded-xl border border-slate-200/70 px-3 py-2.5 text-left transition-colors hover:bg-slate-50"
                        >
                            <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${action.tint}`}
                            >
                                <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
                            </span>

                            <span className="min-w-0 flex-1 truncate text-sm font-medium text-slate-700">
                                {action.label}
                            </span>

                            <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                        </Link>
                    );
                })}
            </div>
        </>
    );
}

export default function QuickActions({ bare = false }) {
    if (bare) return <QuickActionsContent />;

    return (
        <div
            className="
                flex
                h-full
                flex-col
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
            <QuickActionsContent />
        </div>
    );
}
