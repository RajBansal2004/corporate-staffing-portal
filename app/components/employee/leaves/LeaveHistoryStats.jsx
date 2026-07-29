"use client";

import {

    CheckCircle2,

    Clock3,

    XCircle,

    Ban,

} from "lucide-react";

const cards = [

    {

        title: "Approved",

        key: "approved",

        color: "green",

        icon: CheckCircle2,

    },

    {

        title: "Pending",

        key: "pending",

        color: "amber",

        icon: Clock3,

    },

    {

        title: "Rejected",

        key: "rejected",

        color: "red",

        icon: XCircle,

    },

    {

        title: "Cancelled",

        key: "cancelled",

        color: "slate",

        icon: Ban,

    },

];
const styles = {

    green: {

        bg: "bg-green-100",

        text: "text-green-600",

    },

    amber: {

        bg: "bg-amber-100",

        text: "text-amber-600",

    },

    red: {

        bg: "bg-red-100",

        text: "text-red-600",

    },

    slate: {

        bg: "bg-slate-100",

        text: "text-slate-600",

    },

};
export default function LeaveHistoryStats({

    stats = {},

}) {

    return (

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

            {

                cards.map(card => {

                    const Icon = card.icon;

                    return (

                        <div

                            key={card.key}

                            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"

                        >

                            <div className="flex items-center justify-between">

                                <div>

                                    <p className="text-slate-500">

                                        {card.title}

                                    </p>

                                    <h2 className="mt-2 text-4xl font-bold">

                                        {stats?.[card.key] || 0}

                                    </h2>

                                </div>

                                <div className={`${styles[card.color].bg} rounded-2xl p-4`}>

                                    <Icon className={styles[card.color].text} />

                                </div>

                            </div>

                        </div>

                    );

                })

            }

        </div>

    );

}