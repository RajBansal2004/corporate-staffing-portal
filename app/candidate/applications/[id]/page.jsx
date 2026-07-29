"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import {
    Briefcase,
    CalendarDays,
    Clock3,
    MapPin,
    IndianRupee,
    CheckCircle2,
    FileText,
    MessageSquare,
    Building2,
    GraduationCap,
    Award,
    Video,
    MapPinned,
    UserRound,
    MessageCircleMore,
    History,
} from "lucide-react";


import { toast } from "sonner";

import { getApplicationStatus } from "../../../services/candidate.service";

export default function CandidateApplicationDetailsPage() {

    const { id } = useParams();

    const [loading, setLoading] = useState(true);

    const [application, setApplication] = useState(null);

    useEffect(() => {

        loadApplication();

    }, [id]);

    async function loadApplication() {

        try {

            setLoading(true);

            const res = await getApplicationStatus(id);

            setApplication(res.data);

        }

        catch {

            toast.error("Unable to load application");

        }

        finally {

            setLoading(false);

        }

    }

    if (loading) {

        return (

            <div className="p-10">

                Loading...

            </div>

        );

    }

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

    return (

        <div className="space-y-6">

            {/* Header */}
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                    {/* Left */}
                    <div className="space-y-3">

                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                                <Briefcase
                                    size={24}
                                    className="text-[#0D3B8E]"
                                />
                            </div>

                            <div>
                                <h1 className="text-3xl font-bold text-slate-900">
                                    {application.job?.title}
                                </h1>

                                <p className="text-sm text-slate-500">
                                    Job Application Details
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600">

                            <div className="flex items-center gap-2">
                                <CalendarDays
                                    size={16}
                                    className="text-slate-400"
                                />
                                <span>
                                    Applied on{" "}
                                    <span className="font-medium text-slate-800">
                                        {new Date(
                                            application.createdAt
                                        ).toLocaleDateString("en-IN", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric",
                                        })}
                                    </span>
                                </span>
                            </div>

                            {application.job?.department && (
                                <div className="flex items-center gap-2">
                                    <Building2
                                        size={16}
                                        className="text-slate-400"
                                    />
                                    <span>{application.job.department}</span>
                                </div>
                            )}

                            {application.job?.location && (
                                <div className="flex items-center gap-2">
                                    <MapPin
                                        size={16}
                                        className="text-slate-400"
                                    />
                                    <span>{application.job.location}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right */}
                    <div className="flex flex-col items-start gap-2 lg:items-end">

                        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            Current Status
                        </span>

                        <span
                            className={`rounded-full px-5 py-2 text-sm font-semibold shadow-sm ${badge[application.status]}`}
                        >
                            {application.status}
                        </span>
                    </div>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">

                {/* Job Details */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100">
                            <Briefcase className="text-[#0D3B8E]" size={22} />
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-slate-900">
                                Job Details
                            </h2>
                            <p className="text-sm text-slate-500">
                                Position & employment information
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-4">

                        <Info
                            icon={<Building2 size={18} />}
                            label="Department"
                            value={application.job?.department || "-"}
                        />

                        <Info
                            icon={<MapPin size={18} />}
                            label="Location"
                            value={application.job?.location || "-"}
                        />

                        <Info
                            icon={<Clock3 size={18} />}
                            label="Employment Type"
                            value={application.job?.employmentType || "-"}
                        />

                        <Info
                            icon={<IndianRupee size={18} />}
                            label="Salary"
                            value={`₹ ${application.job?.salary?.min?.toLocaleString() || 0} - ₹ ${application.job?.salary?.max?.toLocaleString() || 0}`}
                        />

                        <Info
                            icon={<GraduationCap size={18} />}
                            label="Qualification"
                            value={application.job?.qualification || "-"}
                        />

                        <Info
                            icon={<Award size={18} />}
                            label="Experience"
                            value={`${application.job?.experience?.min || 0} - ${application.job?.experience?.max || 0} Years`}
                        />

                    </div>
                </div>

                {/* Interview Details */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100">
                            <CalendarDays className="text-emerald-700" size={22} />
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-slate-900">
                                Interview Details
                            </h2>
                            <p className="text-sm text-slate-500">
                                Interview schedule & mode
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-4">

                        <Info
                            icon={<CalendarDays size={18} />}
                            label="Interview Date"
                            value={
                                application.interviewDate
                                    ? new Date(
                                        application.interviewDate
                                    ).toLocaleString("en-IN", {
                                        day: "2-digit",
                                        month: "short",
                                        year: "numeric",
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })
                                    : "-"
                            }
                        />

                        <Info
                            icon={<Video size={18} />}
                            label="Interview Mode"
                            value={application.interviewMode || "-"}
                        />

                        <Info
                            icon={<MapPinned size={18} />}
                            label="Location / Meeting Link"
                            value={application.interviewLocation || "-"}
                        />

                        <Info
                            icon={<UserRound size={18} />}
                            label="Interviewer"
                            value={application.interviewer || "-"}
                        />

                        <Info
                            icon={<CheckCircle2 size={18} />}
                            label="Interview Status"
                            value={application.interviewStatus || application.status}
                        />

                    </div>
                </div>

            </div>

            {/* HR Remarks */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                <div className="mb-6 flex items-center gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100">
                        <MessageSquare
                            size={22}
                            className="text-amber-700"
                        />
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-slate-900">
                            HR Remarks
                        </h2>

                        <p className="text-sm text-slate-500">
                            Comments shared by the HR team
                        </p>
                    </div>

                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">

                    {application.hrRemarks ? (

                        <p className="leading-7 text-slate-700 whitespace-pre-line">
                            {application.hrRemarks}
                        </p>

                    ) : (

                        <div className="flex items-center gap-3 text-slate-500">

                            <MessageSquare
                                size={18}
                                className="text-slate-400"
                            />

                            <span>
                                No HR remarks available yet.
                            </span>

                        </div>

                    )}

                </div>

            </div>

            {/* Interview Feedback */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                <div className="mb-6 flex items-center gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100">
                        <MessageCircleMore
                            size={22}
                            className="text-emerald-700"
                        />
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-slate-900">
                            Interview Feedback
                        </h2>

                        <p className="text-sm text-slate-500">
                            Interviewer's comments and evaluation
                        </p>
                    </div>

                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">

                    {application.interviewFeedback ? (

                        <p className="whitespace-pre-line leading-7 text-slate-700">
                            {application.interviewFeedback}
                        </p>

                    ) : (

                        <div className="flex items-center gap-3 text-slate-500">

                            <MessageCircleMore
                                size={18}
                                className="text-slate-400"
                            />

                            <span>
                                Interview has not been completed yet.
                            </span>

                        </div>

                    )}

                </div>

            </div>

            {/* Offer & Resume */}
            <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                    <div className="mb-6 flex items-center gap-3">

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100">
                            <IndianRupee
                                size={22}
                                className="text-green-700"
                            />
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-slate-900">
                                Offer Details
                            </h2>

                            <p className="text-sm text-slate-500">
                                Salary & joining information
                            </p>
                        </div>

                    </div>

                    <div className="grid gap-4">

                        <Info
                            icon={<IndianRupee size={18} />}
                            label="Offered Salary"
                            value={
                                application.offeredSalary
                                    ? `₹ ${application.offeredSalary.toLocaleString()}`
                                    : "-"
                            }
                        />

                        <Info
                            icon={<CalendarDays size={18} />}
                            label="Joining Date"
                            value={
                                application.joiningDate
                                    ? new Date(
                                        application.joiningDate
                                    ).toLocaleDateString("en-IN", {
                                        day: "2-digit",
                                        month: "long",
                                        year: "numeric",
                                    })
                                    : "-"
                            }
                        />

                        <Info
                            icon={<Briefcase size={18} />}
                            label="Employment Type"
                            value={application.employmentType || "-"}
                        />

                        <Info
                            icon={<MapPin size={18} />}
                            label="Work Location"
                            value={application.workLocation || "-"}
                        />

                    </div>

                </div>

                {/* Resume */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                    <div className="mb-6 flex items-center gap-3">

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100">
                            <FileText
                                size={22}
                                className="text-[#0D3B8E]"
                            />
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-slate-900">
                                Resume
                            </h2>

                            <p className="text-sm text-slate-500">
                                Candidate resume document
                            </p>
                        </div>

                    </div>

                    {application.resume?.url ? (

                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">

                            <p className="mb-4 text-sm text-slate-600">
                                Resume is available for download or viewing.
                            </p>

                            <a
                                href={application.resume.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl bg-[#0D3B8E] px-5 py-3 font-medium text-white transition-all duration-200 hover:bg-[#0B3277] hover:shadow-lg"
                            >
                                <FileText size={18} />
                                View Resume
                            </a>

                        </div>

                    ) : (

                        <div className="flex h-40 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50">

                            <FileText
                                size={40}
                                className="mb-3 text-slate-300"
                            />

                            <p className="text-sm text-slate-500">
                                Resume not available
                            </p>

                        </div>

                    )}

                </div>

            </div>

            {/* Application Timeline */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                {/* Header */}
                <div className="mb-6 flex items-center gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100">
                        <History
                            size={22}
                            className="text-violet-700"
                        />
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-slate-900">
                            Application Timeline
                        </h2>
                        <p className="text-sm text-slate-500">
                            Complete history of application status updates
                        </p>
                    </div>

                </div>

                {application.statusHistory?.length ? (

                    <div className="relative ml-3 border-l-2 border-slate-200 pl-8">

                        {application.statusHistory.map((item, index) => (

                            <div
                                key={index}
                                className="relative pb-8 last:pb-0"
                            >

                                {/* Timeline Dot */}
                                <div className="absolute -left-[38px] flex h-7 w-7 items-center justify-center rounded-full border-4 border-white bg-[#0D3B8E] shadow">

                                    <CheckCircle2
                                        size={14}
                                        className="text-white"
                                    />

                                </div>

                                {/* Content */}
                                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">

                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                                        <h4 className="font-semibold text-slate-900">
                                            {item.status}
                                        </h4>

                                        <span className="text-xs text-slate-500">
                                            {new Date(
                                                item.updatedAt
                                            ).toLocaleString("en-IN", {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric",
                                                hour: "2-digit",
                                                minute: "2-digit",
                                            })}
                                        </span>

                                    </div>

                                    <p className="mt-3 text-sm leading-6 text-slate-600">
                                        {item.remarks || "No remarks available."}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                ) : (

                    <div className="flex h-44 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50">

                        <History
                            size={42}
                            className="mb-3 text-slate-300"
                        />

                        <h3 className="font-medium text-slate-700">
                            No Timeline Available
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Status updates will appear here once available.
                        </p>

                    </div>

                )}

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

        <div className="mb-5 flex gap-3">

            <div className="text-[#0D3B8E]">

                {icon}

            </div>

            <div>

                <div className="text-sm text-slate-500">

                    {label}

                </div>

                <div className="font-semibold">

                    {value || "-"}

                </div>

            </div>

        </div>

    );

}