"use client";

import {
    Briefcase,
    Building2,
    MapPin,
    IndianRupee,
    Users,
    UserCheck,
    Calendar,
} from "lucide-react";

export default function JobCard({

    interview,

}) {

    const job = interview?.job || {};

    const recruiter = interview?.recruiter || {};

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b border-slate-200 px-7 py-5">

                <h2 className="text-xl font-bold text-slate-800">

                    Job Information

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Requirement & Position Details

                </p>

            </div>

            {/* Body */}

            <div className="grid gap-5 p-7 md:grid-cols-2">

                <InfoItem
                    icon={<Briefcase size={18} />}
                    label="Job Title"
                    value={job.title}
                />

                <InfoItem
                    icon={<Building2 size={18} />}
                    label="Department"
                    value={job.department}
                />

                <InfoItem
                    icon={<Users size={18} />}
                    label="Vacancies"
                    value={job.vacancies}
                />

                <InfoItem
                    icon={<MapPin size={18} />}
                    label="Location"
                    value={job.location}
                />

                <InfoItem
                    icon={<IndianRupee size={18} />}
                    label="Salary"
                    value={
                        job.salary
                            ? `₹ ${job.salary}`
                            : "-"
                    }
                />

                <InfoItem
                    icon={<Calendar size={18} />}
                    label="Employment Type"
                    value={job.employmentType}
                />

                <InfoItem
                    icon={<UserCheck size={18} />}
                    label="Recruiter"
                    value={
                        recruiter.name ||
                        recruiter.user?.name
                    }
                />

                <InfoItem
                    icon={<Building2 size={18} />}
                    label="Company"
                    value={
                        job.client?.companyName
                    }
                />

            </div>

        </div>

    );

}

function InfoItem({

    icon,

    label,

    value,

}) {

    return (

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">

            <div className="mb-2 flex items-center gap-2 text-[#0D3B8E]">

                {icon}

                <span className="text-sm font-medium">

                    {label}

                </span>

            </div>

            <p className="break-words font-semibold text-slate-800">

                {value || "-"}

            </p>

        </div>

    );

}