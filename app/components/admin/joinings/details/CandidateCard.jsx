"use client";

import {

    User,

    Phone,

    Mail,

    GraduationCap,

    Briefcase,

    IndianRupee,

    MapPin,

} from "lucide-react";

export default function CandidateCard({

    joining,

}) {

    const candidate = joining?.candidate || {};

    const user = candidate?.user || {};

    return (

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b px-6 py-5">

                <h2 className="text-lg font-bold text-slate-800">

                    Candidate Information

                </h2>

            </div>

            {/* Body */}

            <div className="p-6">

                <div className="flex items-start gap-5">

                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100">

                        <User

                            size={34}

                            className="text-[#0D3B8E]"

                        />

                    </div>

                    <div>

                        <h3 className="text-2xl font-bold text-slate-800">

                            {

                                user.name ||

                                candidate.name ||

                                "-"

                            }

                        </h3>

                        <p className="mt-1 text-slate-500">

                            Candidate ID :

                            <span className="ml-2 font-semibold text-slate-700">

                                {candidate._id}

                            </span>

                        </p>
                    </div>

                </div>

                <div className="mt-8 grid gap-5 md:grid-cols-2">

                    <InfoItem

                        icon={<Phone size={18}/>}

                        label="Mobile"

                        value={

                            user.mobile ||

                            candidate.mobile ||

                            "-"

                        }

                    />

                    <InfoItem

                        icon={<Mail size={18}/>}

                        label="Email"

                        value={

                            user.email ||

                            "-"

                        }

                    />

                    <InfoItem

                        icon={<GraduationCap size={18}/>}

                        label="Qualification"

                        value={

                            candidate.qualification ||

                            "-"

                        }

                    />

                    <InfoItem

                        icon={<Briefcase size={18}/>}

                        label="Experience"

                        value={

                            candidate.experience

                                ?

                                `${candidate.experience} Years`

                                :

                                "-"

                        }

                    />

                    <InfoItem

                        icon={<IndianRupee size={18}/>}

                        label="Current Salary"

                        value={

                            candidate.currentSalary

                                ?

                                `₹ ${candidate.currentSalary}`

                                :

                                "-"

                        }

                    />

                    <InfoItem

                        icon={<IndianRupee size={18}/>}

                        label="Expected Salary"

                        value={

                            candidate.expectedSalary

                                ?

                                `₹ ${candidate.expectedSalary}`

                                :

                                "-"

                        }

                    />

                    <div className="md:col-span-2">

                        <InfoItem

                            icon={<MapPin size={18}/>}

                            label="Current Location"

                            value={

                                candidate.currentLocation ||

                                "-"

                            }

                        />

                    </div>

                </div>

                {

                    candidate.skills?.length > 0 && (

                        <div className="mt-8">

                            <h4 className="mb-3 font-semibold text-slate-700">

                                Skills

                            </h4>

                            <div className="flex flex-wrap gap-2">

                                {

                                    candidate.skills.map((skill,index)=>(

                                        <span

                                            key={index}

                                            className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700"

                                        >

                                            {skill}

                                        </span>

                                    ))

                                }

                            </div>

                        </div>

                    )

                }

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

        <div className="flex items-start gap-3 rounded-xl border border-slate-200 p-4">

            <div className="mt-0.5 text-[#0D3B8E]">

                {icon}

            </div>

            <div>

                <p className="text-sm text-slate-500">

                    {label}

                </p>

                <h4 className="font-semibold text-slate-800">

                    {value}

                </h4>

            </div>

        </div>

    );

}