"use client";

import {
    User,
    BadgeCheck,
    Building2,
    Briefcase,
    CalendarDays,
    MapPin,
    CreditCard,
    CircleDollarSign,
    CheckCircle2,
} from "lucide-react";

export default function EmployeeInfo({ payroll }) {

    const employee = payroll.employee || {};

    const details = [
        {
            label: "Employee Code",
            value: employee.employeeCode,
            icon: BadgeCheck,
        },
        {
            label: "Employee Name",
            value: employee.fullName,
            icon: User,
        },
        {
            label: "Department",
            value:
                employee.department?.departmentName || "-",
            icon: Building2,
        },
        {
            label: "Designation",
            value:
                employee.designation?.designationName || "-",
            icon: Briefcase,
        },
        {
            label: "Client",
            value:
                payroll.client?.clientName || "-",
            icon: Building2,
        },
        {
            label: "Site",
            value:
                payroll.site?.siteName || "-",
            icon: MapPin,
        },
        {
            label: "Payroll Month",
            value: `${payroll.month}/${payroll.year}`,
            icon: CalendarDays,
        },
        {
            label: "Payroll No",
            value: payroll.payrollNo,
            icon: CreditCard,
        },
        {
            label: "Payment Status",
            value: payroll.paymentStatus,
            icon: CheckCircle2,
            badge: true,
        },
    ];

    return (
        <div>

            {/* Heading */}

            <div className="mb-6 flex items-center justify-between">

                <div>

                    <h2 className="text-2xl font-bold text-slate-900">
                        Employee Information
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Employee payroll details
                    </p>

                </div>

            </div>

            {/* Cards */}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                {details.map((item, index) => {

                    const Icon = item.icon;

                    return (

                        <div
                            key={index}
                            className="
                                group
                                rounded-2xl
                                border
                                border-slate-200
                                bg-white
                                p-5
                                transition-all
                                duration-300
                                hover:-translate-y-1
                                hover:border-[#0D3B8E]
                                hover:shadow-xl
                            "
                        >

                            <div className="flex items-start justify-between">

                                <div>

                                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        {item.label}
                                    </p>

                                    {item.badge ? (

                                        <span
                                            className={`
                                                mt-3
                                                inline-flex
                                                rounded-full
                                                px-3
                                                py-1.5
                                                text-sm
                                                font-semibold
                                                ${
                                                    item.value === "Paid"
                                                        ? "bg-green-100 text-green-700"
                                                        : item.value === "Pending"
                                                        ? "bg-yellow-100 text-yellow-700"
                                                        : "bg-slate-100 text-slate-700"
                                                }
                                            `}
                                        >
                                            {item.value || "-"}
                                        </span>

                                    ) : (

                                        <h3 className="mt-2 text-base font-semibold text-slate-800 break-words">
                                            {item.value || "-"}
                                        </h3>

                                    )}

                                </div>

                                <div
                                    className="
                                        flex
                                        h-12
                                        w-12
                                        items-center
                                        justify-center
                                        rounded-2xl
                                        bg-blue-50
                                        transition-all
                                        group-hover:bg-[#0D3B8E]
                                    "
                                >

                                    <Icon
                                        size={22}
                                        className="text-[#0D3B8E] group-hover:text-white"
                                    />

                                </div>

                            </div>

                        </div>

                    );

                })}

            </div>

        </div>
    );
}