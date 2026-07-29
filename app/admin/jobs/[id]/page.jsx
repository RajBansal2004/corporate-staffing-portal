"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import {
    Briefcase,
    Building2,
    MapPin,
    IndianRupee,
    CalendarDays,
    Users,
    GraduationCap,
    Clock3,
    CircleDot,
} from "lucide-react";

import Loader from "../../../components/admin/common/LoaderTable";
import PageHeader from "../../../components/admin/common/PageHeader";

import {
    getJob,
} from "../../../services/job.service";

export default function JobDetailsPage() {

    const { id } = useParams();

    const [loading, setLoading] = useState(true);

    const [job, setJob] = useState(null);

    useEffect(() => {

        loadJob();

    }, [id]);

    async function loadJob() {

        try {

            setLoading(true);

            const res = await getJob(id);

            setJob(res.data);

        }

        finally {

            setLoading(false);

        }

    }

    if (loading) {

        return <Loader />;

    }

    if (!job) {

        return null;

    }

    const statusColor = {

        Open: "bg-green-100 text-green-700",

        Closed: "bg-red-100 text-red-700",

        Draft: "bg-yellow-100 text-yellow-700",

    };

    return (

        <div className="space-y-6">

            <PageHeader

                title="Job Details"

                breadcrumb={[

                    {

                        label: "Jobs",

                        href: "/admin/jobs",

                    },

                    {

                        label: job.title,

                    },

                ]}

                showButton={false}

            />

            {/* Header */}

            <div className="rounded-2xl border bg-white p-8">

                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                    <div>

                        <h2 className="text-3xl font-bold text-slate-800">

                            {job.title}

                        </h2>

                        <p className="mt-2 text-slate-500">

                            {job.department}

                        </p>

                    </div>

                    <span

                        className={`inline-flex rounded-full px-5 py-2 text-sm font-semibold ${

                            statusColor[job.status]

                        }`}

                    >

                        {job.status}

                    </span>

                </div>

            </div>

            {/* Overview */}

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

                <Card

                    icon={<Building2 size={20} />}

                    title="Department"

                    value={job.department}

                />

                <Card

                    icon={<MapPin size={20} />}

                    title="Location"

                    value={job.location}

                />

                <Card

                    icon={<Users size={20} />}

                    title="Vacancy"

                    value={job.vacancy}

                />

                <Card

                    icon={<Clock3 size={20} />}

                    title="Employment"

                    value={job.employmentType}

                />

            </div>

            {/* Details */}

            <div className="grid gap-6 lg:grid-cols-2">

                <Section title="Experience">

                    <p>

                        {job.experience?.min} -

                        {" "}

                        {job.experience?.max}

                        {" "}Years

                    </p>

                </Section>

                <Section title="Salary">

                    <p>

                        ₹ {job.salary?.min}

                        {" "}-

                        {" "}

                        ₹ {job.salary?.max}

                    </p>

                </Section>

                <Section title="Qualification">

                    <div className="flex items-center gap-2">

                        <GraduationCap size={18} />

                        {job.qualification || "-"}

                    </div>

                </Section>

                <Section title="Last Date">

                    <div className="flex items-center gap-2">

                        <CalendarDays size={18} />

                        {

                            job.lastDate

                                ?

                                new Date(

                                    job.lastDate

                                ).toLocaleDateString()

                                :

                                "-"

                        }

                    </div>

                </Section>

            </div>

            {/* Skills */}

            <Section title="Skills">

                <div className="flex flex-wrap gap-3">

                    {

                        job.skills?.length

                            ?

                            job.skills.map(skill => (

                                <span

                                    key={skill}

                                    className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700"

                                >

                                    {skill}

                                </span>

                            ))

                            :

                            "-"

                    }

                </div>

            </Section>

            {/* Responsibilities */}

            <Section title="Responsibilities">

                {

                    job.responsibilities?.length

                        ?

                        <ul className="space-y-3">

                            {

                                job.responsibilities.map(

                                    (

                                        item,

                                        index

                                    ) => (

                                        <li

                                            key={index}

                                            className="flex items-start gap-3"

                                        >

                                            <CircleDot

                                                size={16}

                                                className="mt-1 text-[#0D3B8E]"

                                            />

                                            {item}

                                        </li>

                                    )

                                )

                            }

                        </ul>

                        :

                        "-"

                }

            </Section>

            {/* Benefits */}

            <Section title="Benefits">

                {

                    job.benefits?.length

                        ?

                        <ul className="space-y-3">

                            {

                                job.benefits.map(

                                    (

                                        item,

                                        index

                                    ) => (

                                        <li

                                            key={index}

                                            className="flex items-start gap-3"

                                        >

                                            <CircleDot

                                                size={16}

                                                className="mt-1 text-green-600"

                                            />

                                            {item}

                                        </li>

                                    )

                                )

                            }

                        </ul>

                        :

                        "-"

                }

            </Section>

            {/* Description */}

            <Section title="Job Description">

                <p className="whitespace-pre-wrap leading-7 text-slate-700">

                    {

                        job.description

                    }

                </p>

            </Section>

        </div>

    );

}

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

                {value || "-"}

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