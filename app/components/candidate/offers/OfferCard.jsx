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
                rounded-2xl
                border
                border-slate-200/80
                bg-white
                shadow-xs
                transition-all
                duration-200
                hover:border-[#0D3B8E]/30
                hover:shadow-md
            "
        >
            {/* Top Accent */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#072352] via-[#0D3B8E] to-[#1651B5]" />

            <div className="p-5 sm:p-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                        <div className="mb-2 flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF4FF] border border-[#0D3B8E]/15 text-[#0D3B8E] shrink-0">
                                <Building2 size={20} />
                            </div>

                            <div className="min-w-0">
                                <h2 className="truncate text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#0D3B8E] transition-colors">
                                    {designation}
                                </h2>

                                <p className="truncate text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
                                    {company}
                                </p>
                            </div>
                        </div>
                    </div>

                    <OfferStatusBadge status={offer.status} />
                </div>

                {/* Salary */}
                <div className="mt-5 rounded-xl border border-[#0D3B8E]/15 bg-[#EEF4FF]/70 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0D3B8E]">
                        Offered CTC
                    </p>

                    <div className="mt-1.5 flex items-center gap-1.5">
                        <IndianRupee
                            size={20}
                            className="text-[#0D3B8E]"
                        />

                        <span className="text-2xl font-bold text-slate-900">
                            {salary.toLocaleString()}
                        </span>
                    </div>
                </div>

                {/* Info */}
                <div className="mt-5 grid gap-2.5">
                    <InfoRow
                        icon={<CalendarDays size={15} />}
                        label="Joining"
                        value={joiningDate}
                    />

                    <InfoRow
                        icon={<MapPin size={15} />}
                        label="Location"
                        value={offer.workLocation || "-"}
                    />

                    <InfoRow
                        icon={<BriefcaseBusiness size={15} />}
                        label="Employment"
                        value={offer.employmentType || "-"}
                    />

                    <InfoRow
                        icon={<BadgeCheck size={15} />}
                        label="Status"
                        value={offer.status}
                    />
                </div>

                {/* Footer */}
                <div className="mt-5 border-t border-slate-100 pt-4">
                    <div className="flex items-center justify-between text-xs">
                        <div>
                            <span className="text-slate-400">Offer No. </span>
                            <span className="font-semibold text-slate-700">{offer.offerNo}</span>
                        </div>

                        <div className="flex items-center gap-1.5 text-slate-400">
                            <Clock3 size={13} />
                            <span>Updated Recently</span>
                        </div>
                    </div>

                    <Link
                        href={`/candidate/offers/${offer._id}`}
                        className="
                            mt-4
                            flex
                            items-center
                            justify-center
                            gap-2
                            rounded-xl
                            bg-[#0D3B8E]
                            hover:bg-[#092B6B]
                            px-4.5
                            py-2.5
                            text-xs
                            sm:text-sm
                            font-semibold
                            text-white
                            shadow-2xs
                            transition-all
                            duration-150
                        "
                    >
                        View Offer
                        <ArrowRight
                            size={16}
                            className="transition-transform duration-200 group-hover:translate-x-0.5"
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