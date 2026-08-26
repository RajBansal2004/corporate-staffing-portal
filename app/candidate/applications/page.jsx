"use client";

import { useEffect, useMemo, useState } from "react";

import Link from "next/link";

import {
    Search,
    Eye,
    Briefcase,
    CalendarDays,
    Clock3,
    Trophy,
    Building2,
    MapPin,
    ArrowUpRight,
} from "lucide-react";

import { toast } from "sonner";
import Loader from "../../components/admin/common/LoaderTable";
import { getMyApplications } from "../../services/candidate.service";

export default function CandidateApplicationsPage() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadApplications();
    }, []);

    async function loadApplications() {
        try {
            setLoading(true);
            const res = await getMyApplications();
            setApplications(res.data || []);
        } catch (err) {
            console.log(err.response?.data);
            toast.error(
                err.response?.data?.message ||
                err.message ||
                "Unable to load applications"
            );
        } finally {
            setLoading(false);
        }
    }

    const filtered = useMemo(() => {
        const keyword = search.toLowerCase();
        return applications.filter((item) =>
            item.job?.title?.toLowerCase().includes(keyword)
        );
    }, [applications, search]);

    const badge = {
        Applied: "bg-slate-100 text-slate-700 border-slate-200",
        "Under Review": "bg-blue-50 text-[#0D3B8E] border-blue-200",
        Shortlisted: "bg-amber-50 text-amber-700 border-amber-200",
        "Interview Scheduled": "bg-indigo-50 text-indigo-700 border-indigo-200",
        "Interview Completed": "bg-sky-50 text-sky-700 border-sky-200",
        Selected: "bg-emerald-50 text-emerald-700 border-emerald-200",
        Offered: "bg-teal-50 text-teal-700 border-teal-200",
        Joined: "bg-green-50 text-green-700 border-green-200",
        Rejected: "bg-rose-50 text-rose-700 border-rose-200",
    };

    const inReviewCount = applications.filter((a) =>
        ["Applied", "Under Review"].includes(a.status)
    ).length;

    const interviewCount = applications.filter((a) =>
        ["Shortlisted", "Interview Scheduled", "Interview Completed"].includes(a.status)
    ).length;

    const selectedCount = applications.filter((a) =>
        ["Selected", "Offered", "Joined"].includes(a.status)
    ).length;

    if (loading) {
        return <Loader />;
    }

    return (
        <div className="space-y-8 sm:space-y-9">
            {/* Welcome Hero Banner with 4 Small Floating Horizontal Cards */}
            <div className="relative">
                {/* Short, Wide Blue Banner */}
                <div
                    className="
                        relative
                        overflow-hidden
                        rounded-2xl
                        sm:rounded-3xl
                        bg-gradient-to-r
                        from-[#072352]
                        via-[#0D3B8E]
                        to-[#1651B5]
                        px-5
                        pt-4.5
                        pb-11
                        sm:px-7
                        sm:pt-5
                        sm:pb-12
                        lg:px-8
                        lg:pt-5
                        lg:pb-13
                        text-white
                        shadow-xl
                    "
                >
                    {/* Subtle Ambient Decorative Glows */}
                    <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/10 blur-3xl pointer-events-none" />
                    <div className="absolute right-48 -bottom-10 h-44 w-44 rounded-full bg-blue-300/15 blur-3xl pointer-events-none" />

                    {/* Subtle Wave Vector Trace */}
                    <div className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none opacity-10 overflow-hidden">
                        <svg viewBox="0 0 500 200" fill="none" className="w-full h-full object-cover">
                            <path d="M0 120 C150 40 320 180 500 60 L500 200 L0 200 Z" fill="white" />
                        </svg>
                    </div>

                    {/* Left: Banner Copy */}
                    <div className="relative z-10 max-w-2xl">
                        <span
                            className="
                                inline-flex
                                items-center
                                gap-1.5
                                rounded-full
                                bg-white/15
                                border
                                border-white/20
                                px-2.5
                                py-0.5
                                text-[11px]
                                sm:text-xs
                                font-medium
                                text-white
                                backdrop-blur-sm
                                shadow-2xs
                            "
                        >
                            📋 Candidate Portal
                        </span>

                        <h1 className="mt-1.5 text-xl sm:text-2xl lg:text-[26px] font-bold text-white tracking-tight leading-tight">
                            My Applications
                        </h1>

                        <p className="mt-1 text-blue-100/90 text-xs sm:text-[12.5px] leading-snug max-w-xl">
                            Track every application, monitor interview progress and stay updated with your recruitment journey.
                        </p>
                    </div>
                </div>

                {/* 4 Small Floating Compact Statistic Cards Row */}
                <div className="relative z-20 -mt-7 sm:-mt-8 px-3 sm:px-5 lg:px-6">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4.5">
                        <MiniCard
                            title="Total"
                            value={applications.length}
                            subtitle="Applications"
                            icon={Briefcase}
                        />

                        <MiniCard
                            title="In Review"
                            value={inReviewCount}
                            subtitle="Pending"
                            icon={Clock3}
                        />

                        <MiniCard
                            title="Interviews"
                            value={interviewCount}
                            subtitle="Scheduled"
                            icon={CalendarDays}
                        />

                        <MiniCard
                            title="Selected"
                            value={selectedCount}
                            subtitle="Jobs"
                            icon={Trophy}
                        />
                    </div>
                </div>
            </div>

            {/* Search Box */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs">
                <div className="relative max-w-lg">
                    <Search
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search Job Title..."
                        className="
                            h-11
                            w-full
                            rounded-xl
                            border
                            border-slate-300
                            pl-11
                            pr-4
                            text-sm
                            text-slate-800
                            placeholder-slate-400
                            outline-none
                            transition-all
                            focus:border-[#0D3B8E]
                            focus:ring-3
                            focus:ring-[#0D3B8E]/10
                        "
                    />
                </div>
            </div>

            {/* Application List */}
            <div className="space-y-4 sm:space-y-5">
                {filtered.length > 0 ? (
                    filtered.map((app) => (
                        <div
                            key={app._id}
                            className="
                                group
                                rounded-2xl
                                border
                                border-slate-200/80
                                bg-white
                                p-5
                                sm:p-6
                                shadow-xs
                                transition-all
                                duration-200
                                hover:border-[#0D3B8E]/30
                                hover:shadow-md
                            "
                        >
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                                <div className="flex-1">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-[#EEF4FF] border border-[#0D3B8E]/15 text-[#0D3B8E] flex items-center justify-center shrink-0 shadow-2xs">
                                            <Briefcase size={22} className="text-[#0D3B8E]" />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h2 className="text-lg sm:text-xl font-bold text-slate-800 tracking-tight group-hover:text-[#0D3B8E] transition-colors">
                                                {app.job?.title}
                                            </h2>

                                            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
                                                {app.job?.department || "Department"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-600 pl-16">
                                        <div className="flex items-center gap-1.5">
                                            <CalendarDays size={14} className="text-slate-400" />
                                            <span>
                                                Applied:{" "}
                                                <strong className="font-semibold text-slate-700">
                                                    {new Date(app.createdAt).toLocaleDateString()}
                                                </strong>
                                            </span>
                                        </div>

                                        {app.job?.location && (
                                            <div className="flex items-center gap-1.5">
                                                <MapPin size={14} className="text-slate-400" />
                                                <span>{app.job.location}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="flex sm:items-center justify-between lg:justify-end gap-3.5 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                                    <span
                                        className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold border ${
                                            badge[app.status] || "bg-slate-100 text-slate-700 border-slate-200"
                                        }`}
                                    >
                                        {app.status}
                                    </span>

                                    <Link
                                        href={`/candidate/applications/${app._id}`}
                                        className="
                                            inline-flex
                                            items-center
                                            gap-1.5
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
                                        <Eye size={15} />
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-12 sm:p-16 text-center shadow-xs">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF4FF] border border-[#0D3B8E]/15">
                            <Briefcase size={28} className="text-[#0D3B8E]" />
                        </div>

                        <h2 className="mt-5 text-xl sm:text-2xl font-bold text-slate-800">
                            No Applications Yet
                        </h2>

                        <p className="mt-1.5 text-xs sm:text-sm text-slate-500 max-w-sm mx-auto">
                            You haven't applied for any jobs yet. Browse available jobs and apply today.
                        </p>

                        <Link
                            href="/candidate/jobs"
                            className="
                                mt-6
                                inline-flex
                                items-center
                                gap-2
                                rounded-xl
                                bg-[#0D3B8E]
                                hover:bg-[#092B6B]
                                px-6
                                py-2.5
                                text-sm
                                font-semibold
                                text-white
                                shadow-2xs
                                transition
                            "
                        >
                            Browse Jobs
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}

function MiniCard({ title, value, subtitle, icon: Icon }) {
    return (
        <div
            className="
                bg-white
                rounded-2xl
                p-3
                sm:p-3.5
                border
                border-slate-100
                shadow-[0_4px_20px_rgba(0,0,0,0.05)]
                hover:shadow-[0_8px_30px_rgba(13,59,142,0.10)]
                hover:-translate-y-0.5
                transition-all
                duration-200
                flex
                items-center
                gap-3
                min-h-[80px]
                sm:min-h-[86px]
            "
        >
            <div className="w-9 h-9 sm:w-9.5 sm:h-9.5 rounded-full bg-[#EEF4FF] border border-[#0D3B8E]/15 text-[#0D3B8E] flex items-center justify-center shrink-0 shadow-2xs">
                <Icon className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] text-[#0D3B8E]" />
            </div>

            <div className="min-w-0 flex-1">
                <p className="text-[11px] sm:text-xs font-medium text-slate-500 truncate leading-none">
                    {title}
                </p>

                <h3 className="mt-1 text-base sm:text-lg font-bold text-slate-800 tracking-tight leading-tight">
                    {value}
                </h3>

                <p className="text-[10.5px] sm:text-[11px] font-medium text-slate-400 truncate leading-none mt-0.5">
                    {subtitle}
                </p>
            </div>
        </div>
    );
}