"use client";

import Link from "next/link";

import {

    User,

    Briefcase,

    CalendarDays,

    FileText,

    Video,

} from "lucide-react";

import ActionButtons from "../common/ActionButtons";

export default function ApplicationRow({

    application,

    onView,

    onEdit,

    onDelete,

    onStatus,

    onInterview,

    onFeedback,

    onOffer,

    onJoin,

}) {
    console.log(application);
    
    const badge = {

        Applied: "bg-slate-100 text-slate-700",

        "Under Review": "bg-blue-100 text-blue-700",

        Shortlisted: "bg-indigo-100 text-indigo-700",

        "Interview Scheduled": "bg-yellow-100 text-yellow-700",

        "Interview Completed": "bg-purple-100 text-purple-700",

        Selected: "bg-green-100 text-green-700",

        Offered: "bg-emerald-100 text-emerald-700",

        Joined: "bg-green-100 text-green-700",

        Rejected: "bg-red-100 text-red-700",

    };

    return (

        <tr className="border-b border-slate-100 transition hover:bg-slate-50">

            {/* Candidate */}

            <td className="px-6 py-5">

                <div className="flex items-start gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100">

                        <User

                            size={18}

                            className="text-[#0D3B8E]"

                        />

                    </div>

                    <div>

                        <div className="font-semibold text-slate-800">

                            {

                                application.candidate?.user?.name ||

                                application.candidate?.name ||

                                "-"

                            }

                        </div>

                        <div className="mt-1 text-xs text-slate-500">

                            {

                                application.candidate?.user?.email ||

                                "-"

                            }

                        </div>

                    </div>

                </div>

            </td>

            {/* Job */}

            <td className="px-6 py-5">

                <div className="flex items-center gap-2">

                    <Briefcase
                        size={16}
                        className="text-slate-400"
                    />

                    <div>

                        <div className="font-medium">

                            {application.requirement?.jobTitle || "-"}

                        </div>

                        <div className="text-xs text-slate-500">

                            {application.client?.companyName || "-"}

                        </div>

                    </div>

                </div>

            </td>

            {/* Resume */}

            <td className="px-6 py-5 text-center">

                {

                    application.resume?.url ?

                        (

                            <Link

                                href={application.resume.url}

                                target="_blank"

                                className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-slate-50"

                            >

                                <FileText size={15} />

                                Resume

                            </Link>

                        )

                        :

                        "-"

                }

            </td>

            {/* Applied Date */}

            <td className="px-6 py-5">

                <div className="flex items-center gap-2">

                    <CalendarDays

                        size={15}

                        className="text-slate-400"

                    />

                    {

                        application.appliedAt

                            ?

                            new Date(

                                application.appliedAt

                            ).toLocaleDateString()

                            :

                            "-"

                    }

                </div>

            </td>

            {/* Interview */}

            <td className="px-6 py-5">

                {

                    application.interviewDate ?

                        (

                            <div>

                                <div className="flex items-center gap-2 font-medium">

                                    <Video

                                        size={15}

                                    />

                                    {

                                        application.interviewMode

                                    }

                                </div>

                                <div className="mt-1 text-xs text-slate-500">

                                    {

                                        new Date(

                                            application.interviewDate

                                        ).toLocaleDateString()

                                    }

                                </div>

                            </div>

                        )

                        :

                        "-"

                }

            </td>

            {/* Status */}

            <td className="px-6 py-5 text-center">

                <span

                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badge[application.status] ||

                        "bg-slate-100 text-slate-700"

                        }`}

                >

                    {

                        application.status

                    }

                </span>

            </td>

            {/* Actions */}

            <td className="px-6 py-5">

                <div className="flex items-center justify-center gap-2 flex-wrap">

                    <button

                        onClick={() =>

                            onStatus(application)

                        }

                        className="rounded-lg bg-blue-100 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-200"

                    >

                        Status

                    </button>

                    <button

                        onClick={() =>

                            onInterview(application)

                        }

                        className="rounded-lg bg-yellow-100 px-3 py-2 text-xs font-semibold text-yellow-700 hover:bg-yellow-200"

                    >

                        Interview

                    </button>

                    <button

                        onClick={() =>

                            onFeedback(application)

                        }

                        className="rounded-lg bg-purple-100 px-3 py-2 text-xs font-semibold text-purple-700 hover:bg-purple-200"

                    >

                        Feedback

                    </button>

                    <button

                        onClick={() =>

                            onOffer(application)

                        }

                        className="rounded-lg bg-green-100 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-200"

                    >

                        Offer

                    </button>

                    {

                        application.status !== "Joined" && (

                            <button

                                onClick={() =>

                                    onJoin(application)

                                }

                                className="rounded-lg bg-emerald-100 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-200"

                            >

                                Join

                            </button>

                        )

                    }

                    <ActionButtons

                        entity="Application"

                        showView={true}

                        editLink="#"

                        onView={() =>

                            onView(application)

                        }

                        onEdit={() =>

                            onEdit(application)

                        }

                        onDelete={() =>

                            onDelete(application._id)

                        }

                    />

                </div>

            </td>

        </tr>

    );

}