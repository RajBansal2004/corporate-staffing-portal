"use client";

import {

    CalendarDays,

    CheckCircle2,

    Clock3,

    FileCheck,

    UserCheck,

} from "lucide-react";

export default function TimelineCard({

    joining,

}) {

    const timeline = [

        {

            title: "Joining Created",

            date: joining.createdAt,

            icon: CalendarDays,

            color: "text-blue-600",

            bg: "bg-blue-100",

        },

        {

            title: "Documents Uploaded",

            date:

                joining.documents?.length > 0

                    ? joining.updatedAt

                    : null,

            icon: FileCheck,

            color: "text-purple-600",

            bg: "bg-purple-100",

        },

        {

            title: "Joining Approved",

            date:

                joining.status === "Approved" ||

                joining.status === "Joined"

                    ? joining.updatedAt

                    : null,

            icon: CheckCircle2,

            color: "text-green-600",

            bg: "bg-green-100",

        },

        {

            title: "Employee Created",

            date:

                joining.employeeCode

                    ? joining.updatedAt

                    : null,

            icon: UserCheck,

            color: "text-emerald-600",

            bg: "bg-emerald-100",

        },

    ];

    return (

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b px-6 py-5">

                <h2 className="text-lg font-bold text-slate-800">

                    Timeline

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Joining activity history

                </p>

            </div>

            {/* Body */}

            <div className="p-6">

                <div className="relative">

                    <div className="absolute left-5 top-0 bottom-0 w-px bg-slate-200" />

                    {

                        timeline.map((item, index) => {

                            const Icon = item.icon;

                            const completed = !!item.date;

                            return (

                                <div

                                    key={index}

                                    className="relative mb-8 last:mb-0 flex gap-4"

                                >

                                    <div

                                        className={`
                                            relative
                                            z-10
                                            flex
                                            h-10
                                            w-10
                                            items-center
                                            justify-center
                                            rounded-full
                                            ${completed ? item.bg : "bg-slate-100"}
                                        `}

                                    >

                                        <Icon

                                            size={18}

                                            className={

                                                completed

                                                    ? item.color

                                                    : "text-slate-400"

                                            }

                                        />

                                    </div>

                                    <div className="flex-1 pb-2">

                                        <h4 className="font-semibold text-slate-800">

                                            {item.title}

                                        </h4>

                                        {

                                            completed ? (

                                                <p className="mt-1 text-sm text-slate-500">

                                                    {

                                                        new Date(

                                                            item.date

                                                        ).toLocaleString()

                                                    }

                                                </p>

                                            ) : (

                                                <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">

                                                    <Clock3

                                                        size={14}

                                                    />

                                                    Pending

                                                </div>

                                            )

                                        }

                                    </div>

                                </div>

                            );

                        })

                    }

                </div>

            </div>

        </div>

    );

}