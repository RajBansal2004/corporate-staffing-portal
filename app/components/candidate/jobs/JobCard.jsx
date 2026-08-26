"use client";

import Link from "next/link";

import {
    MapPin,
    BriefcaseBusiness,
    IndianRupee,
    Clock3,
    Users,
    CalendarDays,
    CheckCircle2,
} from "lucide-react";

export default function JobCard({
    job,
    applied = false,
}) {
    return (
        <div
            className="
                group
                relative
                overflow-hidden
                rounded-2xl
                border
                border-slate-200/80
                bg-white
                p-5
                sm:p-6
                shadow-xs
                transition-all
                duration-200
                hover:border-[#0D3B8E]/30
                hover:shadow-md
            "
        >

            {/* Top */}

            <div className="flex flex-col gap-6 lg:flex-row lg:justify-between">

                <div className="flex gap-5">

                    {/* Logo */}

                    <div
                        className="
                        flex
                        h-16
                        w-16
                        items-center
                        justify-center
                        rounded-2xl
                        bg-[#0D3B8E]/10
                        text-2xl
                        font-bold
                        text-[#0D3B8E]
                        "
                    >

                        {job.title?.charAt(0)}

                    </div>

                    <div>

                        <h2 className="text-2xl font-bold text-slate-900">

                            {job.title}

                        </h2>

                        <p className="mt-1 text-slate-500">

                            {job.department}

                        </p>

                        <div className="mt-4 flex flex-wrap gap-3">

                            <Tag
                                icon={MapPin}
                                text={job.location}
                            />

                            <Tag
                                icon={BriefcaseBusiness}
                                text={job.employmentType}
                            />

                            <Tag
                                icon={Clock3}
                                text={`${job.experience?.min || 0} - ${job.experience?.max || 0} Years`}
                            />

                            <Tag
                                icon={Users}
                                text={`${job.vacancy} Vacancy`}
                            />

                        </div>

                    </div>

                </div>

                {/* Salary */}

                <div className="text-right">

                    <div
                        className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-full
                        bg-green-50
                        px-4
                        py-2
                        text-green-700
                        "
                    >

                        <IndianRupee size={16} />

                        <span className="font-semibold">

                            {job.salary?.min || 0} - {job.salary?.max || 0}

                        </span>

                    </div>

                    <div className="mt-5">

                        {

                            applied

                                ?

                                <span
                                    className="
                                    inline-flex
                                    items-center
                                    gap-2
                                    rounded-xl
                                    bg-green-100
                                    px-5
                                    py-3
                                    font-semibold
                                    text-green-700
                                    "
                                >

                                    <CheckCircle2 size={18} />

                                    Applied

                                </span>

                                :

                                <Link

                                    href={`/candidate/jobs/${job._id}`}

                                    className="
                                    inline-flex
                                    items-center
                                    rounded-xl
                                    bg-[#0D3B8E]
                                    px-6
                                    py-3
                                    font-semibold
                                    text-white
                                    transition
                                    hover:bg-[#082D73]
                                    "

                                >

                                    Apply Now

                                </Link>

                        }

                    </div>

                </div>

            </div>

            {/* Description */}

            <p
                className="
                mt-6
                line-clamp-2
                text-slate-600
                leading-7
                "
            >

                {job.description}

            </p>

            {/* Skills */}

            {

                job.skills?.length > 0 && (

                    <div className="mt-6 flex flex-wrap gap-3">

                        {

                            job.skills.map((skill) => (

                                <span

                                    key={skill}

                                    className="
                                    rounded-full
                                    bg-slate-100
                                    px-4
                                    py-2
                                    text-sm
                                    font-medium
                                    text-slate-700
                                    "

                                >

                                    {skill}

                                </span>

                            ))

                        }

                    </div>

                )

            }

            {/* Footer */}

            <div
                className="
                mt-7
                flex
                items-center
                justify-between
                border-t
                border-slate-100
                pt-5
                "
            >

                <div
                    className="
                    flex
                    items-center
                    gap-2
                    text-sm
                    text-slate-500
                    "
                >

                    <CalendarDays size={16} />

                    Posted

                    {

                        new Date(

                            job.createdAt

                        ).toLocaleDateString()

                    }

                </div>

                <Link

                    href={`/candidate/jobs/${job._id}`}

                    className="
                    font-semibold
                    text-[#0D3B8E]
                    transition
                    hover:text-[#082D73]
                    "

                >

                    View Details →

                </Link>

            </div>

        </div>

    );

}

function Tag({

    icon: Icon,

    text,

}) {

    return (

        <div
            className="
            flex
            items-center
            gap-2
            rounded-xl
            bg-slate-100
            px-3
            py-2
            text-sm
            text-slate-700
            "
        >

            <Icon size={15} />

            {text}

        </div>

    );

}