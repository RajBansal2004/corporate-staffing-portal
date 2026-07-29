"use client";

import Link from "next/link";
import {
    ArrowRight,
    Building2,
    CalendarDays,
    BriefcaseBusiness,
    IndianRupee,
    MapPin,
    Clock3,
    BadgeCheck,
    FileText,
} from "lucide-react";

import OfferStatusBadge from "./OfferStatusBadge";

export default function OfferCard({ offer }) {

    const company =
        offer?.client?.companyName || "Company";

    const designation =
        offer?.designation ||
        offer?.application?.job?.title ||
        "Designation";

    const salary =
        offer?.offeredSalary || 0;
    const updatedDate = offer?.updatedAt
        ? new Date(offer.updatedAt).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        })
        : "-";

    const offerNumber = offer?.offerNo || "N/A";

    const joiningDate =
        offer?.joiningDate
            ? new Date(offer.joiningDate).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
            })
            : "-";

    return (
        <div
            className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-slate-200
                bg-white
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-blue-300
                hover:shadow-xl
            "
        >
            {/* Top Accent */}

            <div className="h-1 w-full bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-500" />

            <div className="p-6">

                {/* Header */}

                <div className="flex items-start justify-between gap-4">

                    <div className="flex-1 min-w-0">

                        <div className="mb-3 flex items-center gap-2">

                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">

                                <Building2 size={20} />

                            </div>

                            <div className="min-w-0">

                                <h2 className="truncate text-lg font-bold text-slate-900">
                                    {designation}
                                </h2>

                                <p className="truncate text-sm text-slate-500">
                                    {company}
                                </p>

                            </div>

                        </div>

                    </div>

                    <OfferStatusBadge status={offer.status} />

                </div>

                {/* Salary */}

                <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5">

                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">

                        Offered CTC

                    </p>

                    <div className="mt-3 flex items-end gap-2">

                        <IndianRupee
                            size={24}
                            className="text-blue-600"
                        />

                        <span className="text-3xl font-bold text-slate-900">

                            {salary.toLocaleString()}

                        </span>

                    </div>

                </div>

                {/* Info */}

                <div className="mt-6 grid gap-3">

                    <InfoRow
                        icon={<CalendarDays size={17} />}
                        label="Joining"
                        value={joiningDate}
                    />

                    <InfoRow
                        icon={<MapPin size={17} />}
                        label="Location"
                        value={offer.workLocation || "-"}
                    />

                    <InfoRow
                        icon={<BriefcaseBusiness size={17} />}
                        label="Employment"
                        value={offer.employmentType || "-"}
                    />

                    <InfoRow
                        icon={<BadgeCheck size={17} />}
                        label="Status"
                        value={offer.status}
                    />

                </div>

                {/* Footer */}

                <div className="mt-6 border-t border-slate-100 pt-5">

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-xs text-slate-400">
                                Offer No.
                            </p>

                            <p className="mt-1 font-semibold text-slate-700">
                                {offer.offerNo}
                            </p>

                        </div>

                        <div className="flex items-center gap-2 text-sm text-slate-500">

                            <Clock3 size={15} />

                            Updated Recently

                        </div>

                    </div>

                    <Link
                        href={`/candidate/offers/${offer._id}`}
                        className="
                            mt-5
                            flex
                            items-center
                            justify-center
                            gap-2
                            rounded-2xl
                            border
                            border-blue-200
                            bg-blue-50
                            px-5
                            py-3
                            font-semibold
                            text-blue-700
                            transition-all
                            duration-300
                            hover:bg-blue-600
                            hover:text-white
                        "
                    >
                        View Offer

                        <ArrowRight
                            size={18}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>

                </div>

            </div>

        </div>
    );
}

function InfoRow({ icon, label, value }) {

    return (

        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">

            <div className="flex items-center gap-3">

                <div className="text-blue-600">

                    {icon}

                </div>

                <span className="text-sm text-slate-500">

                    {label}

                </span>

            </div>

            <span className="max-w-[140px] truncate text-sm font-semibold text-slate-900">

                {value}

            </span>

        </div>

    );

}