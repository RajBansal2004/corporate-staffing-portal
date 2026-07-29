"use client";

import {
    CalendarDays,
    User,
    Building2,
    Video,
    MapPin,
} from "lucide-react";

import ActionButtons from "../common/ActionButtons";
import InterviewStatusBadge from "./InterviewStatusBadge";

export default function InterviewRow({
    interview,
    onView,
    onReschedule,
    onComplete,
    onNextRound,
    onSelect,
    onReject,
    onDelete,
}) {
    const candidate =
        interview.candidate?.fullName ||
        interview.candidate?.name ||
        interview.candidate?.user?.name ||
        "-";

    const mobile =
        interview.candidate?.user?.mobile ||
        interview.candidate?.mobile ||
        interview.candidate?.phone ||
        "-";

    const client =
        interview.client?.companyName ||
        "-";

    const requirement =
        interview.job?.title ||
        interview.requirement?.jobTitle ||
        "-";

    const interviewer =
        interview.interviewer?.name ||
        interview.assignedRecruiter?.name ||
        "-";

    return (
        <tr className="border-b border-slate-100 transition hover:bg-slate-50">

            {/* Candidate */}

            <td className="w-[250px] px-6 py-5 align-middle">

                <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-blue-100">
                        <User
                            size={20}
                            className="text-[#0D3B8E]"
                        />
                    </div>

                    <div className="min-w-0 flex-1">

                        <h4
                            className="truncate font-semibold text-slate-800"
                            title={candidate}
                        >
                            {candidate}
                        </h4>

                        <p
                            className="truncate text-xs text-slate-500"
                            title={mobile}
                        >
                            {mobile}
                        </p>

                    </div>

                </div>

            </td>

            {/* Client */}

            <td className="w-[220px] px-6 py-5 align-middle">

                <div className="flex items-center gap-2">

                    <Building2
                        size={16}
                        className="flex-shrink-0 text-slate-400"
                    />

                    <span
                        className="truncate"
                        title={client}
                    >
                        {client}
                    </span>

                </div>

            </td>

            {/* Requirement */}

            <td
                className="w-[240px] px-6 py-5 align-middle"
                title={requirement}
            >
                <span className="block truncate">
                    {requirement}
                </span>
            </td>

            {/* Interview Date */}

            <td className="w-[180px] px-6 py-5 align-middle">

                <div className="flex items-center gap-2 whitespace-nowrap">

                    <CalendarDays
                        size={16}
                        className="flex-shrink-0 text-slate-400"
                    />

                    <span>
                        {interview.interviewDate
                            ? new Date(
                                  interview.interviewDate
                              ).toLocaleString()
                            : "-"}
                    </span>

                </div>

            </td>

            {/* Mode */}

            <td className="w-[120px] px-6 py-5 text-center align-middle">

                <div className="inline-flex items-center gap-2 whitespace-nowrap">

                    {interview.interviewMode === "Online" ? (
                        <Video
                            size={16}
                            className="text-green-600"
                        />
                    ) : (
                        <MapPin
                            size={16}
                            className="text-orange-600"
                        />
                    )}

                    <span>{interview.interviewMode}</span>

                </div>

            </td>

            {/* Round */}

            <td className="w-[120px] px-6 py-5 text-center align-middle">

                <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 whitespace-nowrap">
                    Round {interview.round || 1}
                </span>

            </td>

            {/* Interviewer */}

            <td
                className="w-[220px] px-6 py-5 align-middle"
                title={interviewer}
            >
                <span className="block truncate">
                    {interviewer}
                </span>
            </td>

            {/* Status */}

            <td className="w-[140px] px-6 py-5 text-center align-middle">

                <InterviewStatusBadge
                    status={interview.status}
                />

            </td>

            {/* Actions */}

            <td className="w-[220px] px-6 py-5 text-center align-middle">

                <div className="flex flex-nowrap items-center justify-center gap-2 whitespace-nowrap">

                    <ActionButtons
                        entity="Interview"
                        showDelete={false}
                        showEdit={false}
                        showView={true}
                        onView={() => onView(interview)}
                    />

                    <button
                        onClick={() => onReschedule(interview)}
                        className="rounded-lg bg-amber-100 px-3 py-2 text-xs font-semibold text-amber-700 transition hover:bg-amber-200"
                    >
                        Reschedule
                    </button>

                    <button
                        onClick={() => onComplete(interview)}
                        className="rounded-lg bg-blue-100 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-200"
                    >
                        Complete
                    </button>

                    <button
                        onClick={() => onNextRound(interview)}
                        className="rounded-lg bg-purple-100 px-3 py-2 text-xs font-semibold text-purple-700 transition hover:bg-purple-200"
                    >
                        Next Round
                    </button>

                    <button
                        onClick={() => onSelect(interview)}
                        className="rounded-lg bg-green-100 px-3 py-2 text-xs font-semibold text-green-700 transition hover:bg-green-200"
                    >
                        Select
                    </button>

                    <button
                        onClick={() => onReject(interview)}
                        className="rounded-lg bg-red-100 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-200"
                    >
                        Reject
                    </button>

                </div>

            </td>

        </tr>
    );
}