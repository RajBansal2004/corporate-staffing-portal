"use client";

import {

    CheckCircle2,
    Clock3,
    Send,
    XCircle,
    FileText,
    UserCheck

} from "lucide-react";

export default function OfferTimeline({ offer }) {

    const events = [];

    /* Offer Created */

    events.push({

        title: "Offer Created",

        description: "HR generated your offer.",

        date: offer.createdAt,

        icon: FileText,

        color: "bg-blue-500"

    });

    /* Offer Sent */

    if (

        offer.status !== "Draft"

    ) {

        events.push({

            title: "Offer Sent",

            description: "Offer was shared with you.",

            date: offer.sentAt || offer.updatedAt,

            icon: Send,

            color: "bg-indigo-500"

        });

    }

    /* Accepted */

    if (

        offer.status === "Accepted"

    ) {

        events.push({

            title: "Offer Accepted",

            description:

                "You accepted this offer.",

            date:

                offer.acceptedAt ||

                offer.updatedAt,

            icon: CheckCircle2,

            color: "bg-green-500"

        });

    }

    /* Rejected */

    if (

        offer.status === "Rejected"

    ) {

        events.push({

            title: "Offer Rejected",

            description:

                offer.rejectionReason ||

                "Offer rejected.",

            date:

                offer.rejectedAt ||

                offer.updatedAt,

            icon: XCircle,

            color: "bg-red-500"

        });

    }

    /* Joined */

    if (

        offer.application?.status === "Joined"

    ) {

        events.push({

            title: "Successfully Joined",

            description:

                "Congratulations! Your onboarding is complete.",

            date:

                offer.application?.joiningDate,

            icon: UserCheck,

            color: "bg-emerald-500"

        });

    }

    return (

        <div
            className="
                rounded-2xl
                border
                border-slate-200/80
                bg-white
                p-6
                shadow-xs
            "
        >

            <h2
                className="
                    text-xl
                    font-bold
                "
            >

                Activity Timeline

            </h2>

            <div
                className="
                    mt-8
                    space-y-8
                "
            >

                {

                    events.map((event, index) => {

                        const Icon = event.icon;

                        return (

                            <div

                                key={index}

                                className="
                                    relative
                                    flex
                                    gap-5
                                "

                            >

                                {

                                    index !==

                                    events.length - 1 &&

                                    <div
                                        className="
                                            absolute
                                            left-5
                                            top-12
                                            h-full
                                            w-px
                                            bg-slate-200
                                        "
                                    />

                                }

                                <div
                                    className={`
                                        ${event.color}
                                        relative
                                        z-10
                                        flex
                                        h-10
                                        w-10
                                        items-center
                                        justify-center
                                        rounded-full
                                        text-white
                                    `}
                                >

                                    <Icon

                                        size={18}

                                    />

                                </div>

                                <div className="flex-1">

                                    <div
                                        className="
                                            flex
                                            items-center
                                            justify-between
                                            gap-4
                                        "
                                    >

                                        <h3
                                            className="
                                                font-semibold
                                            "
                                        >

                                            {event.title}

                                        </h3>

                                        <span
                                            className="
                                                text-xs
                                                text-slate-500
                                            "
                                        >

                                            {

                                                event.date

                                                    ?

                                                new Date(

                                                    event.date

                                                ).toLocaleDateString(

                                                    "en-IN",

                                                    {

                                                        day:"2-digit",

                                                        month:"short",

                                                        year:"numeric"

                                                    }

                                                )

                                                :

                                                "-"

                                            }

                                        </span>

                                    </div>

                                    <p
                                        className="
                                            mt-2
                                            text-sm
                                            leading-6
                                            text-slate-500
                                        "
                                    >

                                        {event.description}

                                    </p>

                                </div>

                            </div>

                        );

                    })

                }

                {

                    events.length === 0 &&

                    <div
                        className="
                            py-8
                            text-center
                            text-slate-500
                        "
                    >

                        <Clock3
                            className="mx-auto mb-3"
                            size={28}
                        />

                        No activity available.

                    </div>

                }

            </div>

        </div>

    );

}