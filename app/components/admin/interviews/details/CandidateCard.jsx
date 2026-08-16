"use client";

import Image from "next/image";

import {
    User,
    Mail,
    Phone,
    Briefcase,
    GraduationCap,
    IndianRupee,
    Calendar,
    Download,
} from "lucide-react";

export default function CandidateCard({

    interview,

}) {

    const candidate = interview?.candidate || {};

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b border-slate-200 px-7 py-5">

                <h2 className="text-xl font-bold text-slate-800">

                    Candidate Information

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Personal and professional details.

                </p>

            </div>

            {/* Body */}

            <div className="p-7">

                <div className="flex flex-col gap-8 lg:flex-row">

                    {/* Profile */}

                    <div className="flex flex-col items-center">

                        <div className="h-32 w-32 overflow-hidden rounded-full border-4 border-blue-100">

                            <Image

                                src={
                                    candidate?.profileImage?.url ||

                                    "/avatar.png"
                                }

                                alt={
                                    candidate?.user?.name ||

                                    candidate?.name ||

                                    "Candidate"
                                }

                                width={130}

                                height={130}

                                className="h-full w-full object-cover"

                            />

                        </div>

                        <h3 className="mt-4 text-xl font-bold">

                            {

                                candidate?.user?.name ||

                                candidate?.name ||

                                "-"

                            }

                        </h3>

                        <p className="text-sm text-slate-500">

                            {

                                candidate?.designation ||

                                "Candidate"

                            }

                        </p>

                    </div>

                    {/* Details */}

                    <div className="grid flex-1 gap-5 md:grid-cols-2">

                        <InfoItem

                            icon={<Mail size={18}/>}

                            label="Email"

                            value={

                                candidate?.user?.email ||

                                candidate?.email

                            }

                        />

                        <InfoItem

                            icon={<Phone size={18}/>}

                            label="Mobile"

                            value={candidate?.mobile}

                        />

                        <InfoItem

                            icon={<Briefcase size={18}/>}

                            label="Experience"

                            value={`${candidate?.experience || 0} Years`}

                        />

                        <InfoItem

                            icon={<GraduationCap size={18}/>}

                            label="Qualification"

                            value={candidate?.qualification}

                        />

                        <InfoItem

                            icon={<IndianRupee size={18}/>}

                            label="Current Salary"

                            value={candidate?.currentSalary}

                        />

                        <InfoItem

                            icon={<IndianRupee size={18}/>}

                            label="Expected Salary"

                            value={candidate?.expectedSalary}

                        />

                        <InfoItem

                            icon={<Calendar size={18}/>}

                            label="Notice Period"

                            value={candidate?.noticePeriod}

                        />

                        <div>

                            <p className="mb-2 text-sm font-medium text-slate-500">

                                Resume

                            </p>

                            {

                                candidate?.resume?.url ?

                                (

                                    <a

                                        href={candidate.resume.url}

                                        target="_blank"

                                        rel="noreferrer"

                                        className="
                                        inline-flex
                                        items-center
                                        gap-2
                                        rounded-xl
                                        bg-[#0D3B8E]
                                        px-4
                                        py-2
                                        text-white
                                        hover:bg-[#082F74]
                                        "

                                    >

                                        <Download size={17}/>

                                        Download Resume

                                    </a>

                                )

                                :

                                (

                                    <span className="text-slate-400">

                                        Resume Not Uploaded

                                    </span>

                                )

                            }

                        </div>

                    </div>

                </div>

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

            <p className="font-semibold text-slate-800 break-words">

                {value || "-"}

            </p>

        </div>

    );

}