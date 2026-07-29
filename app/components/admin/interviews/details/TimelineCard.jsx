"use client";

import {
    CheckCircle2,
    Circle,
    CalendarDays,
} from "lucide-react";

export default function TimelineCard({

    interview,

}) {

    const timeline = [

        {
            title: "Application Submitted",
            date: interview?.application?.createdAt,
            done: true,
        },

        {
            title: "Interview Scheduled",
            date: interview?.interviewDate,
            done: !!interview?.interviewDate,
        },

        {
            title: "Interview Completed",
            date: interview?.completedAt,
            done: interview?.status === "Completed",
        },

        {
            title: "Selected",
            date: interview?.selectedAt,
            done: interview?.status === "Selected",
        },

        {
            title: "Offer Released",
            date: interview?.offerReleasedAt,
            done: interview?.status === "Offer Released",
        },

        {
            title: "Joined",
            date: interview?.joinedAt,
            done: interview?.status === "Joined",
        },

    ];

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b border-slate-200 px-6 py-5">

                <h2 className="text-xl font-bold text-slate-800">

                    Timeline

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Candidate hiring journey

                </p>

            </div>

            {/* Timeline */}

            <div className="p-6">

                <div className="relative">

                    {

                        timeline.map((item,index)=>(

                            <div

                                key={index}

                                className="relative flex gap-4 pb-8 last:pb-0"

                            >

                                {/* Line */}

                                {

                                    index !== timeline.length-1 && (

                                        <span

                                            className="
                                            absolute
                                            left-[13px]
                                            top-7
                                            h-full
                                            w-[2px]
                                            bg-slate-200
                                            "

                                        />

                                    )

                                }

                                {/* Icon */}

                                <div className="relative z-10">

                                    {

                                        item.done ?

                                        (

                                            <CheckCircle2

                                                size={28}

                                                className="text-green-600"

                                            />

                                        )

                                        :

                                        (

                                            <Circle

                                                size={28}

                                                className="text-slate-300"

                                            />

                                        )

                                    }

                                </div>

                                {/* Content */}

                                <div className="flex-1">

                                    <h4

                                        className={`font-semibold

                                        ${

                                            item.done

                                            ?

                                            "text-slate-800"

                                            :

                                            "text-slate-400"

                                        }

                                        `}

                                    >

                                        {item.title}

                                    </h4>

                                    <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">

                                        <CalendarDays size={15}/>

                                        {

                                            item.date

                                            ?

                                            new Date(item.date).toLocaleString()

                                            :

                                            "-"

                                        }

                                    </div>

                                </div>

                            </div>

                        ))

                    }

                </div>

            </div>

        </div>

    );

}