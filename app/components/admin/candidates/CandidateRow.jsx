"use client";

import {
    User,
    Mail,
    Phone,
    GraduationCap,
    MapPin,
    IndianRupee,
    FileText,
} from "lucide-react";

import ActionButtons from "../common/ActionButtons";

export default function CandidateRow({

    candidate,

    onView,

    onEdit,

    onDelete,

}) {

    const statusColor = {

        New: "bg-slate-100 text-slate-700",

        Shortlisted: "bg-yellow-100 text-yellow-700",

        Interview: "bg-blue-100 text-blue-700",

        Selected: "bg-green-100 text-green-700",

        Rejected: "bg-red-100 text-red-700",

    };

    return (

        <tr className="transition hover:bg-slate-50">

            {/* Candidate */}

            <td className="px-6 py-5">

                <div className="flex items-center gap-3">

                    {

                        candidate.profileImage?.url

                        ?

                        <img

                            src={candidate.profileImage.url}

                            alt="Candidate"

                            className="h-12 w-12 rounded-full object-cover"

                        />

                        :

                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">

                            <User

                                size={22}

                                className="text-slate-600"

                            />

                        </div>

                    }

                    <div>

                        <div className="font-semibold">

                            {candidate.user?.name}

                        </div>

                        <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">

                            <Mail size={13} />

                            {candidate.user?.email}

                        </div>

                        <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">

                            <Phone size={13} />

                            {candidate.user?.mobile}

                        </div>

                    </div>

                </div>

            </td>

            {/* Qualification */}

            <td className="px-6 py-5">

                <div className="flex items-center gap-2">

                    <GraduationCap

                        size={16}

                        className="text-slate-400"

                    />

                    <span>

                        {candidate.qualification}

                    </span>

                </div>

            </td>

            {/* Experience */}

            <td className="px-6 py-5 text-center">

                {candidate.experience} Years

            </td>

            {/* Location */}

            <td className="px-6 py-5">

                <div className="flex items-center gap-2">

                    <MapPin

                        size={16}

                        className="text-slate-400"

                    />

                    {candidate.currentLocation || "-"}

                </div>

            </td>

            {/* Expected Salary */}

            <td className="px-6 py-5 text-center">

                <div className="inline-flex items-center gap-1 font-semibold text-green-600">

                    <IndianRupee size={14} />

                    {candidate.expectedSalary?.toLocaleString() || 0}

                </div>

            </td>

            {/* Status */}

            <td className="px-6 py-5 text-center">

                <span

                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${

                        statusColor[candidate.status] ||

                        "bg-slate-100 text-slate-700"

                    }`}

                >

                    {candidate.status}

                </span>

            </td>

            {/* Resume */}

            <td className="px-6 py-5 text-center">

                {

                    candidate.resume?.url

                    ?

                    <a

                        href={candidate.resume.url}

                        target="_blank"

                        rel="noopener noreferrer"

                        className="inline-flex items-center gap-2 rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-200"

                    >

                        <FileText size={15} />

                        Resume

                    </a>

                    :

                    <span className="text-slate-400">

                        -

                    </span>

                }

            </td>

            {/* Actions */}

            <td className="px-6 py-5">

                <ActionButtons

                    entity="Candidate"

                    showView={true}

                     viewLink={`/admin/candidates/${candidate._id}`}

                    onEdit={() => onEdit(candidate)}

                    onDelete={() => onDelete(candidate._id)}

                />

            </td>

        </tr>

    );

}