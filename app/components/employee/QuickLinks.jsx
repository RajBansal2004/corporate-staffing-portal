"use client";

import Link from "next/link";

import {
    ClipboardCheck,
    Download,
    Calendar,
    User,
    Headphones,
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

        <div className="bg-white border border-[#E5EAF3] rounded-2xl p-5">

            <h3 className="font-bold text-[#0B2A66] mb-5">

                Quick Links

            </h3>

            <div className="space-y-3">

                {links.map((item) => {

                    const Icon = item.icon;

                    return (

                        <Link
                            key={item.href}
                            href={item.href}
                            className="
                                w-full
                                flex
                                items-center
                                justify-between
                                p-3
                                rounded-xl
                                border
                                border-[#E5EAF3]
                                hover:bg-[#F8FAFD]
                                hover:border-[#C9D8F2]
                                transition-all
                                group
                            "
                        >

                            <div className="flex items-center gap-3">

                                <div className="h-10 w-10 rounded-lg bg-[#EEF4FF] flex items-center justify-center">

                                    <Icon
                                        size={18}
                                        className="text-[#0A4BAF]"
                                    />

                                </div>

                                <span className="text-sm font-medium text-[#0B2A66]">

                                    {item.title}

                                </span>

                            </div>

                            <span className="text-gray-400 group-hover:text-[#0A4BAF]">

                                →

                            </span>

                        </Link>

                    );

                })}

            </div>

        </div>

    );

}