"use client";

import {

    FileText,

    Send,

    CheckCircle,

    XCircle,

    Clock3,

    UserCheck,

} from "lucide-react";

export default function TimelineCard({

    offer,

}) {

    const timeline = [

        {

            title: "Offer Created",

            icon: FileText,

            date: offer.createdAt,

            color: "text-blue-600",

            show: true,

        },

        {

            title: "Offer Sent",

            icon: Send,

            date:

                offer.status !== "Draft"

                    ? offer.updatedAt

                    : null,

            color: "text-indigo-600",

            show:

                offer.status !== "Draft",

        },

        {

            title: "Offer Accepted",

            icon: CheckCircle,

            date: offer.acceptedAt,

            color: "text-green-600",

            show:

                offer.status === "Accepted" ||

                offer.status === "Joined",

        },

        {

            title: "Offer Rejected",

            icon: XCircle,

            date: offer.rejectedAt,

            color: "text-red-600",

            show:

                offer.status === "Rejected",

        },

        {

            title: "Offer Expired",

            icon: Clock3,

            date:

                offer.status === "Expired"

                    ? offer.updatedAt

                    : null,

            color: "text-orange-600",

            show:

                offer.status === "Expired",

        },

        {

            title: "Candidate Joined",

            icon: UserCheck,

            date:

                offer.status === "Joined"

                    ? offer.updatedAt

                    : null,

            color: "text-emerald-600",

            show:

                offer.status === "Joined",

        },

    ];

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b border-slate-100 px-6 py-5">

                <h2 className="text-lg font-bold text-slate-800">

                    Offer Timeline

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Complete offer lifecycle.

                </p>

            </div>

            {/* Timeline */}

            <div className="p-6">

                <div className="space-y-6">

                    {timeline

                        .filter(item => item.show)

                        .map((item, index) => {

                            const Icon = item.icon;

                            return (

                                <div

                                    key={index}

                                    className="relative flex gap-4"

                                >

                                    {/* Line */}

                                    {index !==

                                        timeline.filter(x => x.show).length - 1 && (

                                        <div className="absolute left-[18px] top-10 h-full w-px bg-slate-200" />

                                    )}

                                    {/* Icon */}

                                    <div

                                        className={`flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 ${item.color}`}

                                    >

                                        <Icon size={18} />

                                    </div>

                                    {/* Content */}

                                    <div className="pb-6">

                                        <h4 className="font-semibold text-slate-800">

                                            {item.title}

                                        </h4>

                                        <p className="mt-1 text-sm text-slate-500">

                                            {item.date

                                                ? new Date(

                                                      item.date

                                                  ).toLocaleString()

                                                : "-"}

                                        </p>

                                    </div>

                                </div>

                            );

                        })}

                    {!timeline.some(item => item.show) && (

                        <div className="py-10 text-center text-slate-500">

                            No timeline available.

                        </div>

                    )}

                </div>

            </div>

        </div>

    );

}