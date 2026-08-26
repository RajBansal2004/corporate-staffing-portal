"use client";

import { useEffect, useState } from "react";

import {
    Search,
    MapPin,
    BriefcaseBusiness,
    GraduationCap,
    IndianRupee,
    CheckCircle2,
    Trophy,
} from "lucide-react";
import JobCard from "../../components/candidate/jobs/JobCard";
import { getJobs } from "../../services/job.service";
import { getDashboard } from "../../services/candidate.service";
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
                getDashboard(),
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
                        (item) => item.job._id
                    )
                )
            );
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadJobs();
    }, [page]);

    return (
        <div className="space-y-8 sm:space-y-9">
            {/* Welcome Hero Banner with 3 Floating Horizontal Cards */}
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
                            💼 Career Opportunities
                        </span>

                        <h1 className="mt-1.5 text-xl sm:text-2xl lg:text-[26px] font-bold text-white tracking-tight leading-tight">
                            Find Your Dream Job
                        </h1>

                        <p className="mt-1 text-blue-100/90 text-xs sm:text-[12.5px] leading-snug max-w-xl">
                            Explore verified jobs from top companies. Apply instantly and track your recruitment progress from your candidate dashboard.
                        </p>
                    </div>
                </div>

                {/* 3 Small Floating Compact Statistic Cards Row */}
                <div className="relative z-20 -mt-7 sm:-mt-8 px-3 sm:px-5 lg:px-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4.5">
                        <MiniCard
                            title="Available Jobs"
                            value={stats.totalJobs}
                            subtitle="Positions"
                            icon={BriefcaseBusiness}
                        />

                        <MiniCard
                            title="Applied"
                            value={stats.applied}
                            subtitle="Jobs"
                            icon={CheckCircle2}
                        />

                        <MiniCard
                            title="Shortlisted"
                            value={stats.shortlisted}
                            subtitle="Rounds"
                            icon={Trophy}
                        />
                    </div>
                </div>
            </div>

            {/* FILTERS */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs">
                <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
                    <InputIcon
                        icon={MapPin}
                        placeholder="Location"
                        value={filters.location}
                        onChange={(e) =>
                            setFilters({
                                ...filters,
                                location: e.target.value,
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
                                department: e.target.value,
                            })
                        }
                    />

                    <InputIcon
                        icon={GraduationCap}
                        placeholder="Experience (e.g. 2)"
                        value={filters.experience}
                        onChange={(e) =>
                            setFilters({
                                ...filters,
                                experience: e.target.value,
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
                            h-11
                            w-full
                            rounded-xl
                            border
                            border-slate-300
                            bg-white
                            px-3.5
                            text-xs
                            sm:text-sm
                            text-slate-700
                            outline-none
                            transition-all
                            focus:border-[#0D3B8E]
                            focus:ring-3
                            focus:ring-[#0D3B8E]/10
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
                            h-11
                            w-full
                            rounded-xl
                            bg-[#0D3B8E]
                            hover:bg-[#092B6B]
                            text-xs
                            sm:text-sm
                            font-semibold
                            text-white
                            shadow-2xs
                            transition-all
                            duration-150
                        "
                    >
                        Search Jobs
                    </button>
                </div>
            </div>

            {/* JOB LIST */}
            <div className="space-y-4 sm:space-y-5">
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

function InputIcon({ icon: Icon, ...props }) {
    return (
        <div className="relative">
            <Icon
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
                {...props}
                className="
                    h-11
                    w-full
                    rounded-xl
                    border
                    border-slate-300
                    pl-10
                    pr-3.5
                    text-xs
                    sm:text-sm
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
    );
}