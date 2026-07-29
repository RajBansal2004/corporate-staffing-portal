"use client";

import {
    MapPin,
    BriefcaseBusiness,
    IndianRupee,
    GraduationCap
} from "lucide-react";

export default function JobHeader({ job, children }) {

    return (

        <div
            className="
            rounded-3xl
            bg-gradient-to-r
            from-[#0B2A66]
            via-[#0D3B8E]
            to-[#2563EB]
            p-8
            text-white
            shadow-xl
            "
        >

            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">

                <div>

                    <span className="rounded-full bg-white/15 px-3 py-1 text-sm">

                        {job.department}

                    </span>

                    <h1 className="mt-5 text-4xl font-bold">

                        {job.title}

                    </h1>

                    <div className="mt-6 flex flex-wrap gap-5 text-blue-100">

                        <div className="flex items-center gap-2">

                            <MapPin size={18} />

                            {job.location}

                        </div>

                        <div className="flex items-center gap-2">

                            <BriefcaseBusiness size={18} />

                            {job.employmentType}

                        </div>

                        <div className="flex items-center gap-2">

                            <GraduationCap size={18} />

                            {job.experience?.min} - {job.experience?.max} Years

                        </div>

                        <div className="flex items-center gap-2">

                            <IndianRupee size={18} />

                            ₹ {job.salary?.min?.toLocaleString()} - ₹ {job.salary?.max?.toLocaleString()}

                        </div>

                    </div>

                </div>

                {children}

            </div>

        </div>

    );

}