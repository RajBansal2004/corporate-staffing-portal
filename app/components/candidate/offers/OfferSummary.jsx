"use client";

import {
    BriefcaseBusiness,
    Clock3,
    CheckCircle2,
    XCircle,
    TrendingUp
} from "lucide-react";

export default function OfferSummary({ offers = [] }) {

    const total = offers.length;

    const pending = offers.filter(
        o => o.status === "Draft" || o.status === "Sent"
    ).length;

    const accepted = offers.filter(
        o => o.status === "Accepted"
    ).length;

    const rejected = offers.filter(
        o => o.status === "Rejected"
    ).length;

    const latest = offers.length
        ? [...offers].sort(
            (a, b) =>
                new Date(b.createdAt) -
                new Date(a.createdAt)
        )[0]
        : null;

    return (

        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">

            <h2 className="text-xl font-bold">

                Summary

            </h2>

            <div className="mt-6 space-y-5">

                <SummaryItem
                    icon={BriefcaseBusiness}
                    color="text-blue-600"
                    label="Total Offers"
                    value={total}
                />

                <SummaryItem
                    icon={Clock3}
                    color="text-amber-600"
                    label="Pending"
                    value={pending}
                />

                <SummaryItem
                    icon={CheckCircle2}
                    color="text-green-600"
                    label="Accepted"
                    value={accepted}
                />

                <SummaryItem
                    icon={XCircle}
                    color="text-red-600"
                    label="Rejected"
                    value={rejected}
                />

            </div>

            {

                latest &&

                <div className="mt-8 rounded-2xl bg-blue-50 p-5">

                    <div className="flex items-center gap-2">

                        <TrendingUp
                            size={18}
                            className="text-blue-600"
                        />

                        <span className="font-semibold">

                            Latest Offer

                        </span>

                    </div>

                    <h3 className="mt-3 font-bold">

                        {latest.designation}

                    </h3>

                    <p className="mt-1 text-sm text-slate-500">

                        {latest.client?.companyName}

                    </p>

                </div>

            }

        </div>

    );

}

function SummaryItem({

    icon: Icon,

    label,

    value,

    color

}) {

    return (

        <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

                <Icon
                    size={18}
                    className={color}
                />

                <span>{label}</span>

            </div>

            <span className="font-bold">

                {value}

            </span>

        </div>

    );

}