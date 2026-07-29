"use client";

import {
    Mail,
    Phone,
    Building2,
    MapPin
} from "lucide-react";

const Card = ({
    icon,
    title,
    value,
    color
}) => {

    return (

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

            <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>

                {icon}

            </div>

            <p className="text-xs uppercase tracking-wide text-slate-500">

                {title}

            </p>

            <h3 className="mt-2 break-words text-sm font-semibold text-slate-800">

                {value || "-"}

            </h3>

        </div>

    );

};

export default function ProfileStats({ employee }) {

    return (

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">

            <Card
                icon={<Mail className="text-blue-600" size={22} />}
                title="Email"
                value={employee.user?.email}
                color="bg-blue-50"
            />

            <Card
                icon={<Phone className="text-green-600" size={22} />}
                title="Phone"
                value={employee.mobile}
                color="bg-green-50"
            />

            <Card
                icon={<Building2 className="text-orange-600" size={22} />}
                title="Department"
                value={employee.department}
                color="bg-orange-50"
            />

            <Card
                icon={<MapPin className="text-purple-600" size={22} />}
                title="Office"
                value={employee.workLocation}
                color="bg-purple-50"
            />

        </div>

    );

}