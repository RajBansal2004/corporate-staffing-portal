"use client";

import {

    Clock3,

    CheckCircle2,

    XCircle,

    CalendarX,

    Users,

} from "lucide-react";

const cards = [

    {

        title: "Pending Approval",

        value: 18,

        icon: Clock3,

        bg: "bg-amber-100",

        text: "text-amber-600",

    },

    {

        title: "Approved",

        value: 124,

        icon: CheckCircle2,

        bg: "bg-green-100",

        text: "text-green-600",

    },

    {

        title: "Rejected",

        value: 14,

        icon: XCircle,

        bg: "bg-red-100",

        text: "text-red-600",

    },

    {

        title: "Employees On Leave",

        value: 27,

        icon: CalendarX,

        bg: "bg-blue-100",

        text: "text-blue-600",

    },

    {

        title: "Total Employees",

        value: 165,

        icon: Users,

        bg: "bg-violet-100",

        text: "text-violet-600",

    },

];

export default function LeaveKPICards() {

    return (

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5">

            {

                cards.map((card) => {

                    const Icon = card.icon;

                    return (

                        <div

                            key={card.title}

                            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"

                        >

                            <div className="flex items-center justify-between">

                                <div>

                                    <p className="text-slate-500">

                                        {card.title}

                                    </p>

                                    <h2 className="mt-3 text-4xl font-bold">

                                        {card.value}

                                    </h2>

                                </div>

                                <div className={`${card.bg} rounded-2xl p-4`}>

                                    <Icon

                                        className={card.text}

                                        size={26}

                                    />

                                </div>

                            </div>

                        </div>

                    );

                })

            }

        </div>

    );

}