"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

import {
    User,
    Briefcase,
    CalendarDays,
    FileText,
    IndianRupee,
    MessageSquare,
    CheckCircle2,
    Clock3,
    Download,
    ArrowLeft,
} from "lucide-react";

import Loader from "../../../components/admin/common/LoaderTable";
import PageHeader from "../../../components/admin/common/PageHeader";

import { getApplication } from "../../../services/application.service";

export default function ApplicationDetailsPage() {

    const { id } = useParams();

    const [loading, setLoading] = useState(true);

    const [application, setApplication] = useState(null);

    useEffect(() => {

        loadApplication();

    }, [id]);

    async function loadApplication() {

        try {

            setLoading(true);

            const res = await getApplication(id);

            setApplication(res.data);

        }

        finally {

            setLoading(false);

        }

    }

    if (loading) {

        return <Loader />;

    }

    if (!application) {

        return null;

    }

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

        <div className="space-y-6">

            <PageHeader

                title="Application Details"

                showButton={false}

                breadcrumb={[

                    {

                        label: "Applications",

                        href: "/admin/applications",

                    },

                    {

                        label: "Application Details",

                    },

                ]}

            />

            {/* Header */}

            <div className="rounded-2xl border bg-white p-8">

                <div className="flex flex-col gap-6 lg:flex-row lg:justify-between lg:items-center">

                    <div>

                        <h2 className="text-3xl font-bold text-slate-800">

                            {

                                application.candidate?.user?.name ||

                                application.candidate?.name ||

                                "-"

                            }

                        </h2>

                        <p className="mt-2 text-slate-500">

                            {

                                application.job?.title

                            }

                        </p>

                    </div>

                    <span

                        className={`inline-flex rounded-full px-5 py-2 text-sm font-semibold ${

                            badge[application.status]

                        }`}

                    >

                        {

                            application.status

                        }

                    </span>

                </div>

            </div>

            {/* Cards */}

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

                <Card

                    icon={<User size={20}/>}

                    title="Candidate"

                    value={

                        application.candidate?.user?.name ||

                        "-"

                    }

                />

                <Card

                    icon={<Briefcase size={20}/>}

                    title="Applied Job"

                    value={

                        application.job?.title ||

                        "-"

                    }

                />

                <Card

                    icon={<CalendarDays size={20}/>}

                    title="Applied Date"

                    value={

                        application.appliedAt

                        ?

                        new Date(

                            application.appliedAt

                        ).toLocaleDateString()

                        :

                        "-"

                    }

                />

                <Card

                    icon={<IndianRupee size={20}/>}

                    title="Offered Salary"

                    value={

                        application.offeredSalary

                        ?

                        `₹ ${application.offeredSalary}`

                        :

                        "-"

                    }

                />

            </div>

            {/* Resume */}

            <Section title="Resume">

                {

                    application.resume?.url ?

                    (

                        <Link

                            href={application.resume.url}

                            target="_blank"

                            className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 hover:bg-slate-50"

                        >

                            <Download size={18}/>

                            Download Resume

                        </Link>

                    )

                    :

                    "No Resume Uploaded"

                }

            </Section>

            {/* Interview */}

            <Section title="Interview Information">

                <div className="grid gap-5 md:grid-cols-2">

                    <Info

                        icon={<Clock3 size={18}/>}

                        label="Interview Date"

                        value={

                            application.interviewDate

                            ?

                            new Date(

                                application.interviewDate

                            ).toLocaleString()

                            :

                            "-"

                        }

                    />

                    <Info

                        icon={<CheckCircle2 size={18}/>}

                        label="Interview Mode"

                        value={

                            application.interviewMode ||

                            "-"

                        }

                    />

                    <Info

                        icon={<MessageSquare size={18}/>}

                        label="Location"

                        value={

                            application.interviewLocation ||

                            "-"

                        }

                    />

                    <Info

                        icon={<MessageSquare size={18}/>}

                        label="Feedback"

                        value={

                            application.interviewFeedback ||

                            "-"

                        }

                    />

                </div>

            </Section>

            {/* HR Remarks */}

            <Section title="HR Remarks">

                <p className="leading-7 text-slate-700">

                    {

                        application.hrRemarks ||

                        "No remarks"

                    }

                </p>

            </Section>

            {/* Timeline */}

            <Section title="Status Timeline">

                <div className="space-y-5">

                    {

                        application.statusHistory?.length

                        ?

                        application.statusHistory.map(

                            (

                                item,

                                index

                            ) => (

                                <div

                                    key={index}

                                    className="flex gap-4"

                                >

                                    <div className="mt-1 h-3 w-3 rounded-full bg-[#0D3B8E]"/>

                                    <div>

                                        <h4 className="font-semibold">

                                            {

                                                item.status

                                            }

                                        </h4>

                                        <p className="text-sm text-slate-500">

                                            {

                                                item.remarks ||

                                                "-"

                                            }

                                        </p>

                                        <p className="mt-1 text-xs text-slate-400">

                                            {

                                                new Date(

                                                    item.updatedAt

                                                ).toLocaleString()

                                            }

                                        </p>

                                    </div>

                                </div>

                            )

                        )

                        :

                        "No History"

                    }

                </div>

            </Section>

        </div>

    );

}

/* ---------- Small Components ---------- */

function Card({

    icon,

    title,

    value,

}) {

    return (

        <div className="rounded-2xl border bg-white p-6">

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-[#0D3B8E]">

                {icon}

            </div>

            <div className="text-sm text-slate-500">

                {title}

            </div>

            <div className="mt-2 text-lg font-semibold">

                {value}

            </div>

        </div>

    );

}

function Section({

    title,

    children,

}) {

    return (

        <div className="rounded-2xl border bg-white p-6">

            <h3 className="mb-5 text-lg font-bold text-slate-800">

                {title}

            </h3>

            {children}

        </div>

    );

}

function Info({

    icon,

    label,

    value,

}) {

    return (

        <div className="flex gap-3">

            <div className="mt-1 text-[#0D3B8E]">

                {icon}

            </div>

            <div>

                <div className="text-sm text-slate-500">

                    {label}

                </div>

                <div className="font-semibold">

                    {value}

                </div>

            </div>

        </div>

    );

}