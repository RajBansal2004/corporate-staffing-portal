"use client";

import {

    Building2,

    Briefcase,

    Users,

    UserCheck,

    MapPin,

    CalendarDays,

    BadgeCheck,

} from "lucide-react";

export default function ClientCard({

    offer,

}) {

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b border-slate-100 px-7 py-5">

                <h2 className="text-xl font-bold text-slate-800">

                    Job & Client Information

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Client and employment details.

                </p>

            </div>

            {/* Body */}

            <div className="grid gap-6 p-7 md:grid-cols-2">

                <Info

                    icon={<Building2 size={18} />}

                    label="Client"

                    value={

                        offer.client?.companyName ||

                        "-"

                    }

                />

                <Info

                    icon={<Briefcase size={18} />}

                    label="Requirement"

                    value={

                        offer.requirement?.jobTitle ||

                        offer.job?.title ||

                        "-"

                    }

                />

                <Info

                    icon={<Users size={18} />}

                    label="Department"

                    value={

                        offer.department ||

                        "-"

                    }

                />

                <Info

                    icon={<BadgeCheck size={18} />}

                    label="Designation"

                    value={

                        offer.designation ||

                        "-"

                    }

                />

                <Info

                    icon={<UserCheck size={18} />}

                    label="Reporting Manager"

                    value={

                        offer.reportingManager ||

                        "-"

                    }

                />

                <Info

                    icon={<MapPin size={18} />}

                    label="Work Location"

                    value={

                        offer.workLocation ||

                        "-"

                    }

                />

                <Info

                    icon={<Briefcase size={18} />}

                    label="Employment Type"

                    value={

                        offer.employmentType ||

                        "-"

                    }

                />

                <Info

                    icon={<CalendarDays size={18} />}

                    label="Joining Date"

                    value={

                        offer.joiningDate

                            ? new Date(

                                  offer.joiningDate

                              ).toLocaleDateString()

                            : "-"

                    }

                />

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