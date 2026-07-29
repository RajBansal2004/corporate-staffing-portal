"use client";

import {

    FileText,

    IndianRupee,

    CalendarDays,

    Clock3,

    BadgeCheck,

    StickyNote,

} from "lucide-react";

import OfferStatusBadge from "../OfferStatusBadge";

export default function OfferCard({

    offer,

}) {

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b border-slate-100 px-7 py-5">

                <h2 className="text-xl font-bold text-slate-800">

                    Offer Information

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Salary, status and offer details.

                </p>

            </div>

            {/* Body */}

            <div className="grid gap-6 p-7 md:grid-cols-2">

                <Info

                    icon={<FileText size={18} />}

                    label="Offer Number"

                    value={

                        offer.offerNo ||

                        "-"

                    }

                />

                <div>

                    <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-500">

                        <BadgeCheck size={18} />

                        Status

                    </div>

                    <OfferStatusBadge

                        status={offer.status}

                    />

                </div>

                <Info

                    icon={<IndianRupee size={18} />}

                    label="Offered Salary"

                    value={

                        offer.offeredSalary

                            ? `₹ ${offer.offeredSalary}`

                            : "-"

                    }

                />

                <Info

                    icon={<IndianRupee size={18} />}

                    label="Salary Type"

                    value={

                        offer.salaryType ||

                        "-"

                    }

                />

                <Info

                    icon={<Clock3 size={18} />}

                    label="Probation Period"

                    value={`${

                        offer.probationPeriod || 0

                    } Month(s)`}

                />

                <Info

                    icon={<CalendarDays size={18} />}

                    label="Created On"

                    value={

                        offer.createdAt

                            ? new Date(

                                  offer.createdAt

                              ).toLocaleDateString()

                            : "-"

                    }

                />

                <Info

                    icon={<CalendarDays size={18} />}

                    label="Accepted On"

                    value={

                        offer.acceptedAt

                            ? new Date(

                                  offer.acceptedAt

                              ).toLocaleDateString()

                            : "-"

                    }

                />

                <Info

                    icon={<CalendarDays size={18} />}

                    label="Rejected On"

                    value={

                        offer.rejectedAt

                            ? new Date(

                                  offer.rejectedAt

                              ).toLocaleDateString()

                            : "-"

                    }

                />

            </div>

            {/* Remarks */}

            <div className="border-t border-slate-100 px-7 py-6">

                <div className="mb-3 flex items-center gap-2 font-semibold">

                    <StickyNote size={18} />

                    Remarks

                </div>

                <div className="rounded-2xl bg-slate-50 p-5 text-slate-700">

                    {

                        offer.remarks ||

                        "No remarks available."

                    }

                </div>

            </div>

        </div>

    );

}

function Info({

    icon,

    label,

    value,

}) {

    return (

        <div>

            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-500">

                {icon}

                {label}

            </div>

            <div className="text-base font-semibold text-slate-800">

                {value}

            </div>

        </div>

    );

}