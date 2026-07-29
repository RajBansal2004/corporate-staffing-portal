"use client";

import { useEffect, useState } from "react";

import {
    Search,
    MapPin,
    BriefcaseBusiness,
    GraduationCap,
    IndianRupee,
} from "lucide-react";
import JobCard from "../../components/candidate/jobs/JobCard";
import { getJobs } from "../../services/job.service";
import {
    getDashboard
} from "../../services/candidate.service";
import EmptyState from "../../components/candidate/jobs/EmptyState";

import JobSkeleton from "../../components/candidate/jobs/JobSkeleton";

import Pagination from "../../components/admin/common/Pagination";

export default function CandidateJobsPage() {

    const [jobs, setJobs] = useState([]);

    const [loading, setLoading] = useState(true);

    const [page, setPage] = useState(1);

    const [pagination, setPagination] = useState({
        page: 1,
        totalPages: 1,
        total: 0,
    });
    const [filters, setFilters] = useState({
        search: "",
        location: "",
        department: "",
        experience: "",
        employmentType: "",
    });
    const [appliedJobs, setAppliedJobs] = useState(new Set());
    const [stats, setStats] = useState({
        totalJobs: 0,
        applied: 0,
        shortlisted: 0,
    });
    const loadJobs = async () => {
        try {

            setLoading(true);

            const [jobsRes, dashboardRes] = await Promise.all([

                getJobs({
                    page,
                    search: filters.search,
                    location: filters.location,
                    department: filters.department,
                    employmentType: filters.employmentType,
                    experience: filters.experience,
                }),

                getDashboard()

            ]);

            setJobs(jobsRes.data);

            setPagination(jobsRes.pagination);

            setStats({

                totalJobs: jobsRes.pagination.total,

                applied: dashboardRes.data.totalApplications,

                shortlisted: dashboardRes.data.shortlisted,

            });

            setAppliedJobs(

                new Set(

                    dashboardRes.data.applications.map(

                        item => item.job._id

                    )

                )

            );

        }

        catch (err) {

            console.error(err);

        }

        finally {

            setLoading(false);

        }

    };
    useEffect(() => {

        loadJobs();

    }, [page]);

    return (

        <div className="space-y-8">

            {/* HERO */}

            <div
                className="
                relative
                overflow-hidden
                rounded-3xl
                bg-gradient-to-r
                from-[#0B2A66]
                via-[#0D3B8E]
                to-[#2563EB]
                p-8
                lg:p-10
                text-white
                shadow-xl
                "
            >

                <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

                <div className="absolute bottom-0 right-20 h-48 w-48 rounded-full bg-blue-300/10 blur-3xl" />

                <div className="relative z-10">

                    <h1 className="text-4xl font-bold">

                        Find Your Dream Job

                    </h1>

                    <p className="mt-3 max-w-2xl text-blue-100">

                        Explore verified jobs from top companies.
                        Apply instantly and track your recruitment
                        progress from your candidate dashboard.

                    </p>

                    {/* Stats */}

                    <div className="mt-8 grid gap-4 md:grid-cols-3">

                        <StatCard

                            title="Available Jobs"

                            value={stats.totalJobs}

                        />

                        <StatCard

                            title="Applied"

                            value={stats.applied}

                        />

                        <StatCard

                            title="Shortlisted"

                            value={stats.shortlisted}

                        />

                    </div>

                </div>

            </div>

            {/* FILTERS */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

                <div className="grid gap-5 lg:grid-cols-5">

                    <InputIcon
                        icon={MapPin}
                        placeholder="Location"
                        value={filters.location}
                        onChange={(e) =>

                            setFilters({

                                ...filters,

                                location: e.target.value

                            })

                        }
                    />

                    <InputIcon
                        icon={BriefcaseBusiness}
                        placeholder="Department"
                        value={filters.department}
                        onChange={(e) =>

                            setFilters({

                                ...filters,

                                department: e.target.value

                            })

                        }
                    />

                    <InputIcon
                        icon={GraduationCap}
                        placeholder="Experience"
                        value={filters.experience}
                        onChange={(e) =>

                            setFilters({

                                ...filters,

                                experience: e.target.value

                            })

                        }
                    />

                    <select
                        value={filters.employmentType}
                        onChange={(e) =>
                            setFilters({
                                ...filters,
                                employmentType: e.target.value,
                            })
                        }
                        className="
        h-12
        rounded-xl
        border
        border-slate-300
        px-4
    "
                    >
                        <option value="">Employment Type</option>
                        <option value="Full Time">Full Time</option>
                        <option value="Part Time">Part Time</option>
                        <option value="Internship">Internship</option>
                        <option value="Contract">Contract</option>
                    </select>

                    <button
                        onClick={() => {
                            setPage(1);
                            loadJobs();
                        }}
                        className="
        h-12
        rounded-xl
        bg-[#0D3B8E]
        font-semibold
        text-white
        transition
        hover:bg-[#082D73]
    "
                    >
                        Search Jobs
                    </button>

                </div>

            </div>

            {/* JOB LIST */}

            <div className="space-y-6">

                {loading ? (

                    <>
                        <JobSkeleton />
                        <JobSkeleton />
                        <JobSkeleton />
                    </>

                ) : jobs.length === 0 ? (

                    <EmptyState />

                ) : (

                    jobs.map((job) => (
                        <JobCard
                            key={job._id}
                            job={job}
                            applied={appliedJobs.has(job._id)}
                        />
                    ))

                )}

            </div>

            <Pagination
                currentPage={pagination.page}
                totalPages={pagination.totalPages}
                totalRecords={pagination.total}
                perPage={10}
                onPageChange={setPage}
                label="Jobs"
            />

        </div>

    );

}

function StatCard({

    title,

    value,

}) {

    return (

        <div
            className="
            rounded-2xl
            border
            border-white/15
            bg-white/10
            p-5
            backdrop-blur
            "
        >

            <p className="text-sm text-blue-100">

                {title}

            </p>

            <h2 className="mt-2 text-3xl font-bold">

                {value}

            </h2>

        </div>

    );

}

function InputIcon({

    icon: Icon,

    ...props

}) {

    return (

        <div className="relative">

            <Icon

                size={18}

                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"

            />

            <input

                {...props}

                className="
                h-12
                w-full
                rounded-xl
                border
                border-slate-300
                pl-11
                pr-4
                outline-none
                focus:border-[#0D3B8E]
                focus:ring-4
                focus:ring-[#0D3B8E]/10
                "

            />

        </div>

    );

}