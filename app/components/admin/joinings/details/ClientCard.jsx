"use client";

import {

    Building2,

    User,

    Phone,

    Mail,

    MapPin,

    Globe,

} from "lucide-react";

export default function ClientCard({

    joining,

}) {

    const client = joining?.client || {};

    return (

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b px-6 py-5">

                <h2 className="text-lg font-bold text-slate-800">

                    Client Information

                </h2>

            </div>

            {/* Body */}

            <div className="p-6">

                <div className="flex items-start gap-5">

                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">

                        <Building2

                            size={34}

                            className="text-green-700"

                        />

                    </div>

                    <div>

                        <h3 className="text-2xl font-bold text-slate-800">

                            {

                                client.companyName ||

                                "-"

                            }

                        </h3>

                        <p className="mt-1 text-slate-500">

                            Client ID :

                            <span className="ml-2 font-semibold text-slate-700">

                                {

                                    client._id ||

                                    "-"

                                }

                            </span>

                        </p>

                    </div>

                </div>

                <div className="mt-8 grid gap-5 md:grid-cols-2">

                    <InfoItem

                        icon={<User size={18}/>}

                        label="Contact Person"

                        value={

                            client.contactPerson ||

                            "-"

                        }

                    />

                    <InfoItem

                        icon={<Phone size={18}/>}

                        label="Mobile"

                        value={

                            client.mobile ||

                            client.contactNumber ||

                            "-"

                        }

                    />

                    <InfoItem

                        icon={<Mail size={18}/>}

                        label="Email"

                        value={

                            client.email ||

                            "-"

                        }

                    />

                    <InfoItem

                        icon={<Globe size={18}/>}

                        label="Website"

                        value={

                            client.website ||

                            "-"

                        }

                    />

                    <div className="md:col-span-2">

                        <InfoItem

                            icon={<MapPin size={18}/>}

                            label="Address"

                            value={

                                [

                                    client.address,

                                    client.city,

                                    client.state,

                                    client.country,

                                ]

                                .filter(Boolean)

                                .join(", ") ||

                                "-"

                            }

                        />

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

        <div className="flex items-start gap-3 rounded-xl border border-slate-200 p-4">

            <div className="mt-0.5 text-green-700">

                {icon}

            </div>

            <div>

                <p className="text-sm text-slate-500">

                    {label}

                </p>

                <h4 className="font-semibold text-slate-800 break-all">

                    {value}

                </h4>

            </div>

        </div>

    );

}