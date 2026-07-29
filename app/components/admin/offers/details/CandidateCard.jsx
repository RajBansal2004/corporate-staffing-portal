"use client";

import {

    User,

    Mail,

    Phone,

    GraduationCap,

    Briefcase,

    IndianRupee,

    MapPin,

    BadgeCheck,

} from "lucide-react";

export default function CandidateCard({

    offer,

}) {

    const candidate = offer?.candidate || {};

    const user = candidate?.user || {};

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b border-slate-100 px-7 py-5">

                <h2 className="text-xl font-bold text-slate-800">

                    Candidate Information

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Complete candidate profile.

                </p>

            </div>

            {/* Body */}

            <div className="grid gap-6 p-7 md:grid-cols-2">

                <Info

                    icon={<User size={18} />}

                    label="Candidate Name"

                    value={

                        user.name ||

                        "-"

                    }

                />

                <Info

                    icon={<Mail size={18} />}

                    label="Email"

                    value={

                        user.email ||

                        "-"

                    }

                />

                <Info

                    icon={<Phone size={18} />}

                    label="Mobile"

                    value={

                        user.mobile ||

                        "-"

                    }

                />

                <Info

                    icon={<GraduationCap size={18} />}

                    label="Qualification"

                    value={

                        candidate.qualification ||

                        "-"

                    }

                />

                <Info

                    icon={<Briefcase size={18} />}

                    label="Experience"

                    value={`${

                        candidate.experience || 0

                    } Years`}

                />

                <Info

                    icon={<MapPin size={18} />}

                    label="Current Location"

                    value={

                        candidate.currentLocation ||

                        "-"

                    }

                />

                <Info

                    icon={<IndianRupee size={18} />}

                    label="Current Salary"

                    value={

                        candidate.currentSalary

                            ? `₹ ${candidate.currentSalary}`

                            : "-"

                    }

                />

                <Info

                    icon={<IndianRupee size={18} />}

                    label="Expected Salary"

                    value={

                        candidate.expectedSalary

                            ? `₹ ${candidate.expectedSalary}`

                            : "-"

                    }

                />

            </div>

            {/* Skills */}

            <div className="border-t border-slate-100 px-7 py-6">

                <h4 className="mb-4 flex items-center gap-2 font-semibold">

                    <BadgeCheck size={18} />

                    Skills

                </h4>

                <div className="flex flex-wrap gap-2">

                    {candidate.skills?.length ? (

                        candidate.skills.map((skill, index) => {

                            let text = skill;

                            try {

                                if (

                                    typeof skill === "string" &&

                                    skill.startsWith("[")

                                ) {

                                    const arr = JSON.parse(skill);

                                    text = arr.join(", ");

                                }

                            } catch {}

                            return (

                                <span

                                    key={index}

                                    className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-[#0D3B8E]"

                                >

                                    {text}

                                </span>

                            );

                        })

                    ) : (

                        <span className="text-slate-500">

                            No Skills Available

                        </span>

                    )}

                </div>

            </div>

        </div>

    );

}

function Info({

    icon,

    label,

    value,

}) {

    return (

        <div>

            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-500">

                {icon}

                {label}

            </div>

            <div className="text-base font-semibold text-slate-800">

                {value}

            </div>

        </div>

    );

}