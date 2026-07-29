"use client";

import {
    CheckCircle2,
    Clock3,
    TimerReset,
    AlarmClock,
} from "lucide-react";

export default function AttendanceSummary({

    attendance = [],

}) {

    const presentDays = attendance.filter(
        item => item.status === "Present"
    ).length;

    const lateDays = attendance.filter(
        item => (item.lateMinutes || 0) > 0
    ).length;

    const totalHours = attendance.reduce(
        (sum, item) => sum + (item.totalHours || 0),
        0
    );

    const overtimeHours = attendance.reduce(
        (sum, item) => sum + (item.overtimeHours || 0),
        0
    );

    const cards = [

        {
            title: "Present Days",
            value: presentDays,
            icon: CheckCircle2,
            bg: "bg-green-50",
            iconBg: "bg-green-100",
            color: "text-green-600",
        },

        {
            title: "Late Days",
            value: lateDays,
            icon: AlarmClock,
            bg: "bg-orange-50",
            iconBg: "bg-orange-100",
            color: "text-orange-600",
        },

        {
            title: "Working Hours",
            value: `${totalHours.toFixed(1)} h`,
            icon: Clock3,
            bg: "bg-blue-50",
            iconBg: "bg-blue-100",
            color: "text-blue-600",
        },

        {
            title: "Overtime",
            value: `${overtimeHours.toFixed(1)} h`,
            icon: TimerReset,
            bg: "bg-purple-50",
            iconBg: "bg-purple-100",
            color: "text-purple-600",
        },

    ];

    return (

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

            {

                cards.map((card) => {

                    const Icon = card.icon;

                    return (

                        <div

                            key={card.title}

                            className={`
                                ${card.bg}
                                rounded-2xl
                                border
                                border-white
                                shadow-sm
                                hover:shadow-lg
                                transition-all
                                duration-300
                                p-6
                            `}

                        >

                            <div className="flex items-center justify-between">

                                <div>

                                    <p className="text-sm text-gray-500">

                                        {card.title}

                                    </p>

                                    <h2 className="text-3xl font-bold mt-3 text-gray-900">

                                        {card.value}

                                    </h2>

                                </div>

                                <div className={`
                                    ${card.iconBg}
                                    w-14
                                    h-14
                                    rounded-2xl
                                    flex
                                    items-center
                                    justify-center
                                `}>

                                    <Icon
                                        size={26}
                                        className={card.color}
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