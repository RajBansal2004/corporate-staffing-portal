"use client";

import {
    IndianRupee,
    Wallet,
    CheckCircle2,
    Clock3,
    Users
} from "lucide-react";

const cardConfig = {

    total: {
        title: "Total Payroll",
        icon: IndianRupee,
        bg: "bg-blue-50",
        iconBg: "bg-blue-100",
        iconColor: "text-blue-600"
    },

    draft: {
        title: "Draft",
        icon: Clock3,
        bg: "bg-amber-50",
        iconBg: "bg-amber-100",
        iconColor: "text-amber-600"
    },

    approved: {
        title: "Approved",
        icon: CheckCircle2,
        bg: "bg-indigo-50",
        iconBg: "bg-indigo-100",
        iconColor: "text-indigo-600"
    },

    paid: {
        title: "Paid",
        icon: Wallet,
        bg: "bg-emerald-50",
        iconBg: "bg-emerald-100",
        iconColor: "text-emerald-600"
    }

};


function StatCard({

    title,
    icon: Icon,
    value,
    subtitle,
    bg,
    iconBg,
    iconColor

}) {

    return (

        <div
            className={`
                rounded-2xl
                border
                border-slate-200
                ${bg}
                p-6
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-lg
            `}
        >

            <div className="flex items-start justify-between">

                <div>

                    <p className="text-sm font-medium text-slate-500">

                        {title}

                    </p>

                    <h3 className="mt-3 text-3xl font-bold text-slate-900">

                        {value}

                    </h3>

                    {subtitle && (

                        <div
                            className="
                                mt-2
                                flex
                                items-center
                                gap-2
                                text-sm
                                text-slate-500
                            "
                        >

                            <Users size={15} />

                            {subtitle}

                        </div>

                    )}

                </div>


                <div
                    className={`
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-2xl
                        ${iconBg}
                    `}
                >

                    <Icon
                        size={28}
                        className={iconColor}
                    />

                </div>

            </div>

        </div>

    );

}


export default function PayrollStats({

    payrolls = []

}) {

    /*
    |--------------------------------------------------------------------------
    | Total Payroll
    |--------------------------------------------------------------------------
    |
    | Never allow negative salary to appear in dashboard statistics.
    |
    | Example:
    |
    | netSalary = -15000
    |
    | Dashboard total = ₹0
    |
    */

    const totalPayroll = payrolls.reduce(

        (sum, row) => {

            const salary =
                Number(row?.netSalary) || 0;

            return sum + Math.max(salary, 0);

        },

        0

    );


    /*
    |--------------------------------------------------------------------------
    | Payroll Status
    |--------------------------------------------------------------------------
    */

    const draft = payrolls.filter(

        row =>
            row?.paymentStatus === "Draft"

    ).length;


    const approved = payrolls.filter(

        row =>
            row?.paymentStatus === "Approved"

    ).length;


    const paid = payrolls.filter(

        row =>
            row?.paymentStatus === "Paid"

    ).length;


    /*
    |--------------------------------------------------------------------------
    | Employees
    |--------------------------------------------------------------------------
    */

    const employeeCount =
        payrolls.length;


    return (

        <div
            className="
                mb-8
                grid
                gap-6
                sm:grid-cols-2
                xl:grid-cols-4
            "
        >

            {/* Total Payroll */}

            <StatCard

                {...cardConfig.total}

                value={

                    `₹ ${totalPayroll.toLocaleString("en-IN")}`

                }

                subtitle={`${employeeCount} Employees`}

            />


            {/* Draft */}

            <StatCard

                {...cardConfig.draft}

                value={draft}

            />


            {/* Approved */}

            <StatCard

                {...cardConfig.approved}

                value={approved}

            />


            {/* Paid */}

            <StatCard

                {...cardConfig.paid}

                value={paid}

            />

        </div>

    );

}