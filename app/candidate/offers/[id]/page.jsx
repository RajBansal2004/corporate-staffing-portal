"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import {

    ArrowLeft,
    Download,
    Building2,
    BriefcaseBusiness,
    CalendarDays,
    IndianRupee,
    MapPin,
    UserCircle2,
    Loader2

} from "lucide-react";

import Link from "next/link";

import {

    getOffer

} from "../../../services/offer.service";

import OfferStatusBadge from "../../../components/candidate/offers/OfferStatusBadge";
import OfferTimeline from "../../../components/candidate/offers/OfferTimeline";
import OfferActions from "../../../components/candidate/offers/OfferActions";
import OfferSkeleton from "../../../components/candidate/offers/OfferSkeleton";

export default function OfferDetailsPage() {

    const { id } = useParams();

    const [loading, setLoading] = useState(true);

    const [offer, setOffer] = useState(null);

    const [error, setError] = useState("");

    useEffect(() => {

        if (id) {

            loadOffer();

        }

    }, [id]);

    async function loadOffer() {

        try {

            setLoading(true);

            setError("");

            const res = await getOffer(id);

            setOffer(res.data);

        }

        catch (err) {

            setError(

                err?.response?.data?.message ||

                "Unable to load offer."

            );

        }

        finally {

            setLoading(false);

        }

    }

    if (loading) {

        return <OfferSkeleton />;

    }

    if (error) {

        return (

            <div className="rounded-2xl border border-slate-200/80 bg-white p-10 text-center shadow-xs">

                <h2 className="text-2xl font-bold">

                    Something went wrong

                </h2>

                <p className="mt-3 text-slate-500">

                    {error}

                </p>

                <button

                    onClick={loadOffer}

                    className="mt-6 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white"

                >

                    Retry

                </button>

            </div>

        );

    }

    if (!offer) {

        return null;

    }

    const company =

        offer.client?.companyName ||

        "Company";

    const candidate =

        offer.candidate?.user?.name ||

        "-";

    const email =

        offer.candidate?.user?.email ||

        "-";

    const phone =

        offer.candidate?.user?.mobile ||

        offer.candidate?.user?.phone ||

        "-";

    const joiningDate =

        offer.joiningDate

            ?

            new Date(

                offer.joiningDate

            ).toLocaleDateString(

                "en-IN",

                {

                    day: "2-digit",

                    month: "long",

                    year: "numeric"

                }

            )

            :

            "-";

    return (

        <div className="space-y-8">

            {/* Top Navigation */}

            <div className="flex items-center justify-between">

                <Link

                    href="/candidate/offers"

                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 hover:bg-slate-50"

                >

                    <ArrowLeft size={18} />

                    Back to Offers

                </Link>

                <OfferStatusBadge

                    status={offer.status}

                />

            </div>

            {/* Hero */}

            <div

                className="
                    overflow-hidden
                    rounded-3xl
                    bg-gradient-to-r
                    from-blue-700
                    via-blue-600
                    to-indigo-700
                    p-8
                    text-white
                    shadow-xl
                "

            >

                <div className="flex flex-col gap-8 lg:flex-row lg:justify-between">

                    <div>

                        <p className="text-sm text-blue-100">

                            OFFER NUMBER

                        </p>

                        <h1 className="mt-2 text-4xl font-bold">

                            {offer.offerNo}

                        </h1>

                        <h2 className="mt-5 text-3xl font-semibold">

                            {offer.designation}

                        </h2>

                        <div className="mt-4 flex items-center gap-2 text-blue-100">

                            <Building2 size={18} />

                            {company}

                        </div>

                    </div>

                    <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">

                        <div className="text-sm text-blue-100">

                            Offered Salary

                        </div>

                        <div className="mt-3 flex items-center gap-2 text-4xl font-bold">

                            <IndianRupee size={32} />

                            {Number(

                                offer.offeredSalary || 0

                            ).toLocaleString()}

                        </div>

                        <div className="mt-3 text-blue-100">

                            {offer.salaryType}

                        </div>

                    </div>

                </div>

            </div>

            {/* Main Grid */}

            <div className="grid gap-8 xl:grid-cols-12">

                {/* Left */}

                <div className="space-y-8 xl:col-span-8">

                    {/* Candidate + Company */}

                    <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">

                        <div className="mb-8 flex items-center justify-between">

                            <h2 className="text-2xl font-bold text-slate-900">

                                Candidate Information

                            </h2>

                            <UserCircle2
                                className="text-blue-600"
                                size={28}
                            />

                        </div>

                        <div className="grid gap-5 md:grid-cols-2">

                            <InfoCard
                                icon={<UserCircle2 size={18} />}
                                label="Candidate"
                                value={candidate}
                            />

                            <InfoCard
                                icon={<Building2 size={18} />}
                                label="Company"
                                value={company}
                            />

                            <InfoCard
                                icon={<BriefcaseBusiness size={18} />}
                                label="Designation"
                                value={offer.designation}
                            />

                            <InfoCard
                                icon={<Building2 size={18} />}
                                label="Department"
                                value={offer.department || "-"}
                            />

                            <InfoCard
                                icon={<MapPin size={18} />}
                                label="Work Location"
                                value={offer.workLocation || "-"}
                            />

                            <InfoCard
                                icon={<CalendarDays size={18} />}
                                label="Joining Date"
                                value={joiningDate}
                            />

                            <InfoCard
                                icon={<UserCircle2 size={18} />}
                                label="Reporting Manager"
                                value={offer.reportingManager || "-"}
                            />

                            <InfoCard
                                icon={<BriefcaseBusiness size={18} />}
                                label="Employment"
                                value={offer.employmentType || "-"}
                            />

                        </div>

                    </div>

                    {/* Compensation */}

                    <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">

                        <h2 className="mb-8 text-2xl font-bold text-slate-900">

                            Compensation Details

                        </h2>

                        <div className="grid gap-5 md:grid-cols-2">

                            <InfoCard
                                icon={<IndianRupee size={18} />}
                                label="Annual Salary"
                                value={`₹ ${Number(
                                    offer.offeredSalary || 0
                                ).toLocaleString("en-IN")}`}
                            />

                            <InfoCard
                                icon={<BriefcaseBusiness size={18} />}
                                label="Salary Type"
                                value={offer.salaryType || "-"}
                            />

                            <InfoCard
                                icon={<CalendarDays size={18} />}
                                label="Probation"
                                value={
                                    offer.probationPeriod
                                        ? `${offer.probationPeriod} Month(s)`
                                        : "-"
                                }
                            />

                            <InfoCard
                                icon={<CalendarDays size={18} />}
                                label="Joining"
                                value={joiningDate}
                            />

                        </div>

                    </div>

                    {/* HR Notes */}

                    <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">

                        <h2 className="mb-6 text-2xl font-bold text-slate-900">

                            HR Remarks

                        </h2>

                        <div className="rounded-2xl bg-slate-50 p-6 leading-8 text-slate-600">

                            {

                                offer.remarks ||

                                "No remarks available."

                            }

                        </div>

                    </div>

                </div>

                {/* Right */}

                <div className="xl:col-span-4">

                    <div className="sticky top-24 space-y-6">

                        <OfferActions

                            offer={offer}

                            onSuccess={loadOffer}

                        />

                        <OfferTimeline

                            offer={offer}

                        />

                    </div>

                </div>

            </div>
        </div>

    );

}

/* ==========================================================
   Helper Components
========================================================== */

function InfoCard({
    icon,
    label,
    value,
}) {

    return (

        <div
            className="
                group
                relative
                overflow-hidden
                rounded-2xl
                bg-gradient-to-br
                from-white
                to-slate-50
                p-5
                shadow-sm
                ring-1
                ring-slate-200
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-lg
                hover:ring-blue-200
            "
        >

            {/* Accent */}

            <div
                className="
                    absolute
                    left-0
                    top-0
                    h-full
                    w-1
                    rounded-r-full
                    bg-blue-600
                    opacity-0
                    transition-all
                    duration-300
                    group-hover:opacity-100
                "
            />

            <div className="flex items-start gap-4">

                {/* Icon */}

                <div
                    className="
                        flex
                        h-12
                        w-12
                        shrink-0
                        items-center
                        justify-center
                        rounded-2xl
                        bg-blue-50
                        text-blue-600
                        transition-all
                        duration-300
                        group-hover:bg-blue-600
                        group-hover:text-white
                    "
                >
                    {icon}
                </div>

                {/* Content */}

                <div className="min-w-0 flex-1">

                    <p
                        className="
                            text-xs
                            font-semibold
                            uppercase
                            tracking-[0.15em]
                            text-slate-400
                        "
                    >
                        {label}
                    </p>

                    <h4
                        className="
                            mt-2
                            break-words
                            text-lg
                            font-semibold
                            leading-7
                            text-slate-900
                        "
                    >
                        {value || "-"}
                    </h4>

                </div>

            </div>

        </div>

    );

}

function SummaryRow({

    label,

    value

}) {

    return (

        <div
            className="
                flex
                items-center
                justify-between
                gap-4
                border-b
                border-slate-100
                py-3
            "
        >

            <span
                className="
                    text-slate-500
                "
            >

                {label}

            </span>

            <span
                className="
                    text-right
                    font-semibold
                    text-slate-800
                "
            >

                {value}

            </span>

        </div>

    );

}
function QuickInfo({

    icon,

    label,

    value,

}) {

    return (

        <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">

            <div className="flex items-center gap-2 text-blue-100">

                {icon}

                <span className="text-sm">

                    {label}

                </span>

            </div>

            <div className="mt-2 text-lg font-semibold text-white">

                {value}

            </div>

        </div>

    );

}

function StatItem({

    title,

    value,

}) {

    return (

        <div>

            <p className="text-xs uppercase tracking-wider text-slate-500">

                {title}

            </p>

            <p className="mt-1 font-semibold text-slate-900">

                {value}

            </p>

        </div>

    );

}
