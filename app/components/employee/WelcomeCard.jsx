"use client";

import {
    FileText,
    CalendarDays,
    Fingerprint,
    Wallet,
} from "lucide-react";

export default function WelcomeCard({

    employee,

    dashboard,

    loading

}) {

    if (loading) {

        return (

            <div className="bg-white border border-[#E5EAF3] rounded-2xl p-5 animate-pulse">

                <div className="h-8 w-72 bg-gray-200 rounded"></div>

                <div className="h-4 w-96 bg-gray-100 rounded mt-3"></div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">

                    {[1, 2, 3, 4].map((item) => (

                        <div
                            key={item}
                            className="border border-[#E5EAF3] rounded-xl p-4"
                        >
                            <div className="h-12 w-12 bg-gray-200 rounded-xl mx-auto"></div>

                            <div className="h-3 bg-gray-200 rounded mt-4"></div>

                            <div className="h-6 bg-gray-300 rounded mt-3"></div>

                            <div className="h-3 bg-gray-200 rounded mt-3"></div>

                        </div>

                    ))}

                </div>

            </div>

        );

    }

   const stats = [

    {
        title: "HR Notices",
        value: dashboard?.notices?.unread ?? 0,
        sub: "Unread",
        icon: FileText,
        bg: "bg-indigo-50",
        color: "text-indigo-600",
    },

    {
        title: "Approved Leave",
        value: dashboard?.leave?.approved ?? 0,
        sub: "Approved",
        icon: CalendarDays,
        bg: "bg-orange-50",
        color: "text-orange-500",
    },

    {
        title: "Attendance",
        value: dashboard?.attendance?.today ?? "-",
        sub:
            dashboard?.attendance?.totalHours
                ? `${dashboard.attendance.totalHours} Hours`
                : "Today",
        icon: Fingerprint,
        bg: "bg-green-50",
        color: "text-green-600",
    },

    {
        title: "Payroll",
        value: dashboard?.payroll?.latestSalary
            ? `₹${dashboard.payroll.latestSalary.toLocaleString()}`
            : "-",
        sub: dashboard?.payroll?.month ?? "-",
        icon: Wallet,
        bg: "bg-emerald-50",
        color: "text-emerald-600",
    },

];

    return (

        <div className="bg-white border border-[#E5EAF3] rounded-2xl p-6">

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                <div>

                    <h2 className="text-3xl font-bold text-[#0B2A66]">

                        Welcome Back,

                        {" "}

                        {employee?.user?.name || "Employee"}

                    </h2>

                    <p className="text-gray-500 mt-2">

                        {employee?.designation || "-"}

                        {" • "}

                        {employee?.department || "-"}

                    </p>

                    <p className="text-sm text-gray-400 mt-1">

                        Employee Code :

                        {" "}

                        {employee?.employeeCode || "-"}

                    </p>

                </div>

            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">

                {stats.map((item, index) => {

                    const Icon = item.icon;

                    return (

                        <div

                            key={index}

                            className="border border-[#E5EAF3] rounded-xl p-5 hover:shadow-md transition"

                        >

                            <div

                                className={`h-12 w-12 rounded-xl flex items-center justify-center ${item.bg}`}

                            >

                                <Icon

                                    size={22}

                                    className={item.color}

                                />

                            </div>

                            <p className="text-xs text-gray-500 mt-4">

                                {item.title}

                            </p>

                            <h3 className="text-xl font-bold text-[#0B2A66] mt-2">

                                {item.value}

                            </h3>

                            <p className="text-xs text-gray-400 mt-1">

                                {item.sub}

                            </p>

                        </div>

                    );

                })}

            </div>

        </div>

    );

}