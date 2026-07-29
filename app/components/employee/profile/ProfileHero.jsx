"use client";

import Image from "next/image";
import Link from "next/link";

import {
    ShieldCheck,
    Pencil,
    BriefcaseBusiness,
    Building2,
    CalendarDays,
    BadgeCheck,
    UserCircle2,
} from "lucide-react";

export default function ProfileHero({ employee }) {

    return (

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0D3B8E] via-[#1E4ED8] to-[#2563EB] shadow-2xl">

            {/* Background Blur */}
            <div className="absolute -top-24 -right-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl"></div>

            <div className="relative p-8 lg:p-10">

                <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

                    {/* Left */}
                    <div className="flex flex-col items-center gap-6 lg:flex-row">

                        <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-white shadow-xl">

                            <Image
                                fill
                                alt="Profile"
                                className="object-cover"
                                src={employee.profileImage || "/team.jpg"}
                            />

                        </div>

                        <div className="text-center lg:text-left">

                            <p className="text-sm uppercase tracking-[4px] text-blue-200">
                                Employee Portal
                            </p>

                            <div className="mt-2 flex flex-wrap items-center justify-center gap-3 lg:justify-start">

                                <h1 className="text-4xl font-bold text-white">

                                    {employee.user?.name || "Employee"}

                                </h1>

                                <span className="inline-flex items-center gap-2 rounded-full bg-green-500/20 px-4 py-2 text-sm font-medium text-white backdrop-blur">

                                    <ShieldCheck size={16} />

                                    {employee.status || "Active"}

                                </span>

                            </div>

                            <p className="mt-3 text-lg text-blue-100">

                                {employee.designation || "Designation"}

                            </p>

                            <p className="text-blue-200">

                                {employee.department || "Department"}

                            </p>

                        </div>

                    </div>

                    {/* Right */}

                    <Link
                        href="/employee/profile/edit"
                        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3 font-semibold text-blue-700 shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
                    >
                        <Pencil size={18} />
                        Edit Profile
                    </Link>

                </div>

                {/* Bottom Cards */}

                <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">

                    <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur">

                        <div className="flex items-center gap-3">

                            <BadgeCheck className="text-white" size={22} />

                            <div>

                                <p className="text-xs uppercase tracking-wide text-blue-200">

                                    Employee Code

                                </p>

                                <h3 className="mt-1 font-semibold text-white">

                                    {employee.employeeCode || "-"}

                                </h3>

                            </div>

                        </div>

                    </div>

                    <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur">

                        <div className="flex items-center gap-3">

                            <Building2 className="text-white" size={22} />

                            <div>

                                <p className="text-xs uppercase tracking-wide text-blue-200">

                                    Department

                                </p>

                                <h3 className="mt-1 font-semibold text-white">

                                    {employee.department || "-"}

                                </h3>

                            </div>

                        </div>

                    </div>

                    <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur">

                        <div className="flex items-center gap-3">

                            <BriefcaseBusiness className="text-white" size={22} />

                            <div>

                                <p className="text-xs uppercase tracking-wide text-blue-200">

                                    Designation

                                </p>

                                <h3 className="mt-1 font-semibold text-white">

                                    {employee.designation || "-"}

                                </h3>

                            </div>

                        </div>

                    </div>

                    <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur">

                        <div className="flex items-center gap-3">

                            <CalendarDays className="text-white" size={22} />

                            <div>

                                <p className="text-xs uppercase tracking-wide text-blue-200">

                                    Joining Date

                                </p>

                                <h3 className="mt-1 font-semibold text-white">

                                    {employee.joiningDate || "-"}

                                </h3>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}