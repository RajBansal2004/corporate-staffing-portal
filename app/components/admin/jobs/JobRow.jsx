"use client";

import {
    Briefcase,
    MapPin,
    IndianRupee,
    Users,
} from "lucide-react";

import ActionButtons from "../common/ActionButtons";

export default function JobRow({

    job,

    onView,

    onEdit,

    onDelete,

}) {

    const statusColor = {

        Open: "bg-green-100 text-green-700",

        Closed: "bg-red-100 text-red-700",

        Draft: "bg-yellow-100 text-yellow-700",

    };

    const formatSalary = (value) => {

        if (!value) return "0";

        if (value >= 100000) {

            return `${(value / 100000).toFixed(1)}L`;

        }

        return value.toLocaleString();

    };

    return (

        <tr className="border-b border-slate-100 transition hover:bg-slate-50">

            {/* Job */}

            <td className="whitespace-nowrap px-6 py-5">

                <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100">

                        <Briefcase

                            size={20}

                            className="text-[#0D3B8E]"

                        />

                    </div>

                    <div>

                        <h3 className="font-semibold text-slate-800">

                            {job.title}

                        </h3>

                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">

                            <span>{job.department}</span>

                            <span>•</span>

                            <span>{job.employmentType}</span>

                        </div>

                    </div>

                </div>

            </td>

            {/* Location */}

            <td className="whitespace-nowrap px-6 py-5">

                <div className="flex items-center gap-2">

                    <MapPin

                        size={15}

                        className="text-slate-400"

                    />

                    <span>{job.location}</span>

                </div>

            </td>

            {/* Experience */}

            <td className="whitespace-nowrap px-6 py-5 text-center">

                {job.experience?.min} - {job.experience?.max} Years

            </td>

            {/* Salary */}

            <td className="whitespace-nowrap px-6 py-5 text-center">

                <div className="inline-flex items-center gap-1 font-semibold text-green-600">

                    <IndianRupee size={15} />

                    {formatSalary(job.salary?.min)}

                    -

                    {formatSalary(job.salary?.max)}

                </div>

            </td>

            {/* Vacancy */}

            <td className="whitespace-nowrap px-6 py-5 text-center">

                <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1">

                    <Users

                        size={15}

                        className="text-slate-500"

                    />

                    <span className="font-medium">

                        {job.vacancy}

                    </span>

                </div>

            </td>

            {/* Status */}

            <td className="whitespace-nowrap px-6 py-5 text-center">

                <span

                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${

                        statusColor[job.status] ||

                        "bg-slate-100 text-slate-700"

                    }`}

                >

                    {job.status}

                </span>

            </td>

            {/* Actions */}

            <td
                className="
                text-center
                px-6
                py-5
               
                "
            >

                <ActionButtons

                    entity="Job"

                    showView

                    onView={() => onView(job)}

                    onEdit={() => onEdit(job)}

                    onDelete={() => onDelete(job._id)}

                />

            </td>

        </tr>

    );

}