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
    color,
    borderColor,
}) => {
    return (
        <div className={`rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all duration-200 hover:shadow-md hover:${borderColor}`}>
            <div className={`mb-3.5 flex h-11 w-11 items-center justify-center rounded-xl border ${color} shadow-2xs`}>
                {icon}
            </div>

            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {title}
            </p>

            <h3 className="mt-1 break-words text-sm font-bold text-slate-900 leading-snug">
                {value || "-"}
            </h3>
        </div>
    );
};

export default function ProfileStats({ employee }) {
    if (!employee) return null;

    return (
        <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            <Card
                icon={<Mail className="text-[#0D3B8E]" size={20} />}
                title="Email"
                value={employee.user?.email}
                color="bg-[#EEF4FF] border-[#0D3B8E]/15"
                borderColor="border-blue-200"
            />

            <Card
                icon={<Phone className="text-emerald-600" size={20} />}
                title="Phone"
                value={employee.mobile}
                color="bg-emerald-50 border-emerald-100"
                borderColor="border-emerald-200"
            />

            <Card
                icon={<Building2 className="text-orange-500" size={20} />}
                title="Department"
                value={employee.department}
                color="bg-orange-50 border-orange-100"
                borderColor="border-orange-200"
            />

            <Card
                icon={<MapPin className="text-purple-600" size={20} />}
                title="Office Location"
                value={employee.workLocation}
                color="bg-purple-50 border-purple-100"
                borderColor="border-purple-200"
            />
        </div>
    );
}