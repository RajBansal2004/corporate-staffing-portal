"use client";

import {

    BadgeCheck,

    CalendarDays,

    Clock3,

    Briefcase,

    Building2,

    UserCheck,

    MapPin,

    ShieldCheck,

    Hash,

} from "lucide-react";

import JoiningStatusBadge from "../JoiningStatusBadge";

export default function JoiningCard({

    joining,

}) {

    return (

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="flex items-center justify-between border-b px-6 py-5">

                <div>

                    <h2 className="text-lg font-bold text-slate-800">

                        Joining Information

                    </h2>

                    <p className="mt-1 text-sm text-slate-500">

                        Employee onboarding information.

                    </p>

                </div>

                <JoiningStatusBadge

                    status={joining.status}

                />

            </div>

            {/* Body */}

            <div className="grid gap-5 p-6 md:grid-cols-2">

                <InfoItem

                    icon={<Hash size={18}/>}

                    label="Joining Number"

                    value={joining.joiningNo}

                />

                <InfoItem

                    icon={<BadgeCheck size={18}/>}

                    label="Employee Code"

                    value={

                        joining.employeeCode ||

                        "-"

                    }

                />

                <InfoItem

                    icon={<Briefcase size={18}/>}

                    label="Designation"

                    value={

                        joining.designation ||

                        "-"

                    }

                />

                <InfoItem

                    icon={<Building2 size={18}/>}

                    label="Department"

                    value={

                        joining.department ||

                        "-"

                    }

                />

                <InfoItem

                    icon={<ShieldCheck size={18}/>}

                    label="Employment Type"

                    value={

                        joining.employmentType ||

                        "-"

                    }

                />

                <InfoItem

                    icon={<CalendarDays size={18}/>}

                    label="Joining Date"

                    value={

                        joining.joiningDate

                            ?

                            new Date(

                                joining.joiningDate

                            ).toLocaleDateString()

                            :

                            "-"

                    }

                />

                <InfoItem

                    icon={<CalendarDays size={18}/>}

                    label="Reporting Date"

                    value={

                        joining.reportingDate

                            ?

                            new Date(

                                joining.reportingDate

                            ).toLocaleDateString()

                            :

                            "-"

                    }

                />

                <InfoItem

                    icon={<Clock3 size={18}/>}

                    label="Reporting Time"

                    value={

                        joining.reportingTime ||

                        "-"

                    }

                />

                <InfoItem

                    icon={<UserCheck size={18}/>}

                    label="Reporting Manager"

                    value={

                        joining.reportingManager ||

                        "-"

                    }

                />

                <InfoItem

                    icon={<ShieldCheck size={18}/>}

                    label="Probation"

                    value={

                        joining.probationMonths

                            ?

                            `${joining.probationMonths} Months`

                            :

                            "-"

                    }

                />

                <div className="md:col-span-2">

                    <InfoItem

                        icon={<MapPin size={18}/>}

                        label="Reporting Location"

                        value={

                            joining.reportingLocation ||

                            "-"

                        }

                    />

                </div>

                {

                    joining.remarks && (

                        <div className="md:col-span-2 rounded-xl border border-slate-200 bg-slate-50 p-5">

                            <h4 className="mb-2 font-semibold text-slate-700">

                                Remarks

                            </h4>

                            <p className="text-sm leading-6 text-slate-600">

                                {joining.remarks}

                            </p>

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