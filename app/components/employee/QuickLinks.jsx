"use client";

import Link from "next/link";
import {
    ClipboardCheck,
    Download,
    Calendar,
    User,
    Headphones,
    Link2,
    ArrowRight,
} from "lucide-react";

const links = [
    {
        title: "Apply Leave",
        href: "/employee/leaves",
        icon: ClipboardCheck,
    },
    {
        title: "Download Payslip",
        href: "/employee/payroll",
        icon: Download,
    },
    {
        title: "Attendance",
        href: "/employee/attendance",
        icon: Calendar,
    },
    {
        title: "My Profile",
        href: "/employee/profile",
        icon: User,
    },
    {
        title: "Help Desk",
        href: "/employee/helpdesk",
        icon: Headphones,
    },
];

export default function QuickLinks() {
    return (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs h-full flex flex-col justify-between">
            <div>
                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FF] border border-[#0D3B8E]/15 text-[#0D3B8E] shrink-0 shadow-2xs">
                        <Link2 size={20} className="text-[#0D3B8E]" />
                    </div>

                    <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                        Quick Links
                    </h2>
                </div>

                {/* Links List */}
                <div className="space-y-2.5">
                    {links.map((item) => {
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="
                                    group
                                    flex
                                    items-center
                                    justify-between
                                    p-2.5
                                    sm:p-3
                                    rounded-xl
                                    border
                                    border-slate-100
                                    bg-slate-50/40
                                    hover:bg-[#EEF4FF]/50
                                    hover:border-blue-200
                                    transition-all
                                    duration-200
                                "
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EEF4FF] border border-[#0D3B8E]/10 text-[#0D3B8E] group-hover:scale-105 transition-transform duration-200 shadow-2xs">
                                        <Icon size={17} />
                                    </div>

                                    <span className="text-sm font-semibold text-slate-700 group-hover:text-[#0D3B8E] transition-colors">
                                        {item.title}
                                    </span>
                                </div>

                                <ArrowRight
                                    size={16}
                                    className="text-slate-400 group-hover:text-[#0D3B8E] group-hover:translate-x-1 transition-all"
                                />
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}