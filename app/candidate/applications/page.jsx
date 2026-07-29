"use client";

import { useEffect, useMemo, useState } from "react";

import Link from "next/link";

import {

    Search,

    Eye,

    Briefcase,

    CalendarDays,

} from "lucide-react";

import { toast } from "sonner";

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

        }

        catch (err) {
            console.log(err.response?.data);
            toast.error(
                err.response?.data?.message ||
                err.message ||
                "Unable to load applications"
            );

        }

        finally {

            setLoading(false);

        }

    }

    const filtered = useMemo(() => {

        const keyword = search.toLowerCase();

        return applications.filter(item =>

            item.job?.title

                ?.toLowerCase()

                .includes(keyword)

        );

    }, [

        applications,

        search,

    ]);

    const badge = {

        Applied: "bg-slate-100 text-slate-700",

        "Under Review": "bg-blue-100 text-blue-700",

        Shortlisted: "bg-yellow-100 text-yellow-700",

        "Interview Scheduled": "bg-indigo-100 text-indigo-700",

        "Interview Completed": "bg-purple-100 text-purple-700",

        Selected: "bg-green-100 text-green-700",

        Offered: "bg-emerald-100 text-emerald-700",

        Joined: "bg-green-100 text-green-700",

        Rejected: "bg-red-100 text-red-700",

    };

    if (loading) {

        return (

            <div className="p-10">

                Loading...

            </div>

        );

    }

    return (

        <div className="space-y-8">

            {/* Header */}

            <div className="rounded-3xl overflow-hidden bg-gradient-to-r from-[#0B2A66] via-[#0D3B8E] to-[#1D4ED8] p-8 lg:p-10 text-white shadow-xl">

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

                    <div>

                        <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm backdrop-blur">

                            📋 Candidate Portal

                        </span>

                        <h1 className="mt-5 text-4xl lg:text-5xl font-bold">

                            My Applications

                        </h1>

                        <p className="mt-3 max-w-xl text-blue-100">

                            Track every application, monitor interview progress and stay updated with your recruitment journey.

                        </p>

                    </div>

                    <div className="grid grid-cols-2 gap-4 min-w-[280px]">

                        <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur">

                            <p className="text-sm text-blue-100">

                                Total

                            </p>

                            <h2 className="mt-2 text-3xl font-bold">

                                {applications.length}

                            </h2>

                        </div>

                        <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur">

                            <p className="text-sm text-blue-100">

                                Showing

                            </p>

                            <h2 className="mt-2 text-3xl font-bold">

                                {filtered.length}

                            </h2>

                        </div>

                    </div>

                </div>

            </div>

            {/* Search */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

                <div className="relative max-w-lg">

                    <Search

                        size={18}

                        className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"

                    />

                    <input

                        value={search}

                        onChange={(e) => setSearch(e.target.value)}

                        placeholder="Search Job Title..."

                        className="
                    w-full
                    rounded-2xl
                    border
                    border-slate-300
                    py-4
                    pl-12
                    pr-5
                    outline-none
                    transition
                    focus:border-[#0D3B8E]
                    focus:ring-4
                    focus:ring-[#0D3B8E]/10
                    "

                    />

                </div>

            </div>

            {/* Applications */}

            <div className="space-y-5">

                {

                    filtered.length > 0

                        ?

                        filtered.map((app) => (

                            <div

                                key={app._id}

                                className="
                            rounded-3xl
                            border
                            border-slate-200
                            bg-white
                            p-7
                            transition-all
                            duration-300
                            hover:border-[#0D3B8E]
                            hover:shadow-xl
                            "

                            >

                                <div className="flex flex-col lg:flex-row justify-between gap-8">

                                    <div className="flex-1">

                                        <div className="flex items-center gap-4">

                                            <div className="
                                        h-14
                                        w-14
                                        rounded-2xl
                                        bg-[#EEF4FF]
                                        flex
                                        items-center
                                        justify-center
                                        ">

                                                <Briefcase

                                                    size={28}

                                                    className="text-[#0D3B8E]"

                                                />

                                            </div>

                                            <div>

                                                <h2 className="text-2xl font-bold text-slate-800">

                                                    {app.job?.title}

                                                </h2>

                                                <p className="text-slate-500">

                                                    {app.job?.department || "Department"}

                                                </p>

                                            </div>

                                        </div>

                                        <div className="mt-6 flex flex-wrap gap-8">

                                            <div>

                                                <p className="text-xs uppercase text-slate-400">

                                                    Applied On

                                                </p>

                                                <div className="mt-2 flex items-center gap-2 text-slate-700">

                                                    <CalendarDays size={16} />

                                                    {new Date(app.createdAt).toLocaleDateString()}

                                                </div>

                                            </div>

                                            <div>

                                                <p className="text-xs uppercase text-slate-400">

                                                    Location

                                                </p>

                                                <p className="mt-2 text-slate-700">

                                                    {app.job?.location || "-"}

                                                </p>

                                            </div>

                                        </div>

                                    </div>

                                    <div className="flex flex-col items-end justify-between">

                                        <span

                                            className={`rounded-full px-5 py-2 text-sm font-semibold ${badge[app.status]}`}

                                        >

                                            {app.status}

                                        </span>

                                        <Link

                                            href={`/candidate/applications/${app._id}`}

                                            className="
                                        mt-8
                                        inline-flex
                                        items-center
                                        gap-2
                                        rounded-2xl
                                        bg-[#0D3B8E]
                                        px-6
                                        py-3
                                        font-semibold
                                        text-white
                                        transition
                                        hover:bg-[#082D73]
                                        "

                                        >

                                            <Eye size={18} />

                                            View Details

                                        </Link>

                                    </div>

                                </div>

                            </div>

                        ))

                        :

                        (

                            <div className="rounded-3xl border bg-white p-20 text-center shadow-sm">

                                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#EEF4FF]">

                                    <Briefcase

                                        size={40}

                                        className="text-[#0D3B8E]"

                                    />

                                </div>

                                <h2 className="mt-8 text-3xl font-bold">

                                    No Applications Yet

                                </h2>

                                <p className="mt-3 text-slate-500">

                                    You haven't applied for any jobs yet.

                                </p>

                                <Link

                                    href="/jobs"

                                    className="
                                mt-8
                                inline-flex
                                items-center
                                rounded-2xl
                                bg-[#0D3B8E]
                                px-7
                                py-3
                                font-semibold
                                text-white
                                transition
                                hover:bg-[#082D73]
                                "

                                >

                                    Browse Jobs

                                </Link>

                            </div>

                        )

                }

            </div>

        </div>

    );

}