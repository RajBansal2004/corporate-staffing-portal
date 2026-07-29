"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Pencil, ArrowLeft, UserCircle2 } from "lucide-react";

import Loading from "../../components/employee/profile/loading";
import ProfileStats from "../../components/employee/profile/ProfileStats";
import ProfileCompletion from "../../components/employee/profile/ProfileCompletion";

import PersonalInformation from "../../components/employee/profile/PersonalInformation";
import EmploymentInformation from "../../components/employee/profile/EmploymentInformation";
import BankInformation from "../../components/employee/profile/BankInformation";
import EmergencyInformation from "../../components/employee/profile/EmergencyInformation";
import Documents from "../../components/employee/profile/Documents";

import { getMyProfile } from "../../services/employee.service";
import Image from "next/image";

export default function ProfilePage() {

    const [employee, setEmployee] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const loadProfile = async () => {

        try {

            setLoading(true);

            setError("");

            const response = await getMyProfile();

            if (response.success) {

                setEmployee(response.data);

            } else {

                setError("Unable to load profile.");

            }

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data?.message ||
                "Something went wrong."
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadProfile();

    }, []);

    if (loading) {

        return <Loading />;

    }

    if (error) {

        return (

            <div className="flex min-h-screen items-center justify-center bg-slate-50">

                <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">

                    <h2 className="text-2xl font-bold text-red-600">

                        Oops!

                    </h2>

                    <p className="mt-3 text-slate-600">

                        {error}

                    </p>

                    <button

                        onClick={loadProfile}

                        className="mt-6 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"

                    >

                        Retry

                    </button>

                </div>

            </div>

        );

    }

    if (!employee) {

        return (

            <div className="flex min-h-screen items-center justify-center">

                Employee Not Found

            </div>

        );

    }

    return (

        <div className="min-h-screen bg-slate-50">

            <div className="mx-auto max-w-7xl">

                <div className="mb-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                    <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 px-8 py-8 text-white">

                        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                                <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-white shadow-xl">

                                    <Image
                                        fill
                                        alt="Profile"
                                        className="object-cover"
                                        src={employee.profileImage || "/team.jpg"}
                                    />

                                </div>
                                <div>

                                    <p className="text-sm uppercase tracking-widest text-blue-100">
                                        Employee Portal
                                    </p>

                                    <h1 className="mt-1 text-4xl font-bold">
                                        {employee.user?.name || "Employee Name"}
                                    </h1>

                                    <div className="mt-2 flex flex-wrap items-center gap-3 text-blue-100">

                                        <span>
                                            {employee.designation || "Designation"}
                                        </span>

                                        <span className="hidden sm:block">•</span>

                                        <span>
                                            {employee.department || "Department"}
                                        </span>

                                    </div>

                                    <p className="mt-2 max-w-xl text-blue-100">
                                        View and manage your personal information,
                                        employment details, salary information and documents.
                                    </p>

                                </div>

                            </div>
                            <div className="flex flex-wrap items-center gap-3">

                                <Link
                                    href="/employee/profile/edit"
                                    className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 shadow-lg transition hover:scale-105"
                                >
                                    <Pencil size={18} />
                                    Edit Profile
                                </Link>

                            </div>

                        </div>

                    </div>

                    {/* Bottom Stats */}
                    <div className="grid grid-cols-2 gap-6 bg-slate-50 px-8 py-5 md:grid-cols-4">

                        <div>
                            <p className="text-xs uppercase tracking-wide text-slate-500">
                                Employee Code
                            </p>

                            <h3 className="mt-1 font-semibold text-slate-800">
                                {employee.employeeCode || "-"}
                            </h3>
                        </div>

                        <div>
                            <p className="text-xs uppercase tracking-wide text-slate-500">
                                Department
                            </p>

                            <h3 className="mt-1 font-semibold text-slate-800">
                                {employee.department || "-"}
                            </h3>
                        </div>

                        <div>
                            <p className="text-xs uppercase tracking-wide text-slate-500">
                                Designation
                            </p>

                            <h3 className="mt-1 font-semibold text-slate-800">
                                {employee.designation || "-"}
                            </h3>
                        </div>

                        <div>
                            <p className="text-xs uppercase tracking-wide text-slate-500">
                                Status
                            </p>

                            <span
                                className={`mt-2 inline-flex rounded-full px-3 py-1 text-sm font-semibold ${employee.status === "Active"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700"
                                    }`}
                            >
                                {employee.status}
                            </span>
                        </div>

                    </div>

                </div>

                {/* Hero */}

                {/* <ProfileHero employee={employee} /> */}

                {/* Profile Completion */}

                <ProfileCompletion employee={employee} />

                {/* Stats */}

                <ProfileStats employee={employee} />
                {/* ================================
                        Information Sections
                ================================= */}

                <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">

                    {/* Personal Information */}

                    <div className="h-full">

                        <PersonalInformation
                            employee={employee}
                        />

                    </div>

                    {/* Employment Information */}

                    <div className="h-full">

                        <EmploymentInformation
                            employee={employee}
                        />

                    </div>

                </div>



                {/* ================================
                        Banking + Emergency
                ================================= */}

                <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">

                    {/* Bank Details */}

                    <div className="h-full">

                        <BankInformation
                            employee={employee}
                        />

                    </div>

                    {/* Emergency Details */}

                    <div className="h-full">

                        <EmergencyInformation
                            employee={employee}
                        />

                    </div>

                </div>


                {/* ================================
                        Additional Details
                ================================= */}

                <div className="mt-8 rounded-3xl border bg-white p-8 shadow-sm">

                    <h2 className="mb-6 text-2xl font-bold">

                        About Employee

                    </h2>

                    <div className="grid gap-6 md:grid-cols-2">

                        <div>

                            <p className="text-sm text-slate-500">

                                Aadhaar Number

                            </p>

                            <p className="mt-2 font-semibold">

                                {employee.aadhaarNumber || "-"}

                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-slate-500">

                                PAN Number

                            </p>

                            <p className="mt-2 font-semibold">

                                {employee.panNumber || "-"}

                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-slate-500">

                                Qualification

                            </p>

                            <p className="mt-2 font-semibold">

                                {employee.qualification || "-"}

                            </p>

                        </div>

                        <div>

                            <p className="text-sm text-slate-500">

                                Experience

                            </p>

                            <p className="mt-2 font-semibold">

                                {employee.experience || "-"}

                            </p>

                        </div>

                        <div className="md:col-span-2">

                            <p className="text-sm text-slate-500">

                                Remarks

                            </p>

                            <p className="mt-2 leading-7 text-slate-700">

                                {employee.remarks ||

                                    "No remarks available."}

                            </p>

                        </div>

                    </div>

                </div>
                {/* =====================================
                        Documents
                ====================================== */}

                <div className="mt-8">

                    <Documents employee={employee} />

                </div>



                {/* =====================================
                        Account Information
                ====================================== */}

                <div className="mt-8 rounded-3xl border border-slate-200 bg-white shadow-sm">

                    <div className="border-b border-slate-200 px-8 py-6">

                        <h2 className="text-2xl font-bold text-slate-800">

                            Account Information

                        </h2>

                        <p className="mt-1 text-sm text-slate-500">

                            Employee account & login details.

                        </p>

                    </div>

                    <div className="grid gap-6 p-8 md:grid-cols-2 xl:grid-cols-4">

                        <div>

                            <p className="text-sm text-slate-500">

                                Full Name

                            </p>

                            <h3 className="mt-2 font-semibold text-slate-800">

                                {employee.user?.name || "-"}

                            </h3>

                        </div>

                        <div>

                            <p className="text-sm text-slate-500">

                                Email Address

                            </p>

                            <h3 className="mt-2 font-semibold text-slate-800 break-all">

                                {employee.user?.email || "-"}

                            </h3>

                        </div>

                        <div>

                            <p className="text-sm text-slate-500">

                                Mobile Number

                            </p>

                            <h3 className="mt-2 font-semibold text-slate-800">

                                {employee.mobile || "-"}

                            </h3>

                        </div>

                        <div>

                            <p className="text-sm text-slate-500">

                                Account Status

                            </p>

                            <span
                                className={`mt-2 inline-flex rounded-full px-4 py-2 text-sm font-semibold ${employee.status === "Active"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700"
                                    }`}
                            >
                                {employee.status || "-"}
                            </span>

                        </div>

                    </div>

                </div>



                {/* =====================================
                        Timeline
                ====================================== */}

                <div className="mt-8 rounded-3xl border border-slate-200 bg-white shadow-sm">

                    <div className="border-b px-8 py-6">

                        <h2 className="text-2xl font-bold">

                            Activity Timeline

                        </h2>

                    </div>

                    <div className="space-y-8 p-8">

                        <div className="flex gap-5">

                            <div className="mt-1 h-4 w-4 rounded-full bg-green-500"></div>

                            <div>

                                <h4 className="font-semibold">

                                    Employee Account Created

                                </h4>

                                <p className="text-sm text-slate-500">

                                    Employee profile successfully created.

                                </p>

                            </div>

                        </div>

                        <div className="flex gap-5">

                            <div className="mt-1 h-4 w-4 rounded-full bg-blue-500"></div>

                            <div>

                                <h4 className="font-semibold">

                                    Joined Company

                                </h4>

                                <p className="text-sm text-slate-500">

                                    {

                                        employee.joiningDate

                                            ?

                                            new Date(
                                                employee.joiningDate
                                            ).toLocaleDateString()

                                            :

                                            "-"

                                    }

                                </p>

                            </div>

                        </div>

                        <div className="flex gap-5">

                            <div className="mt-1 h-4 w-4 rounded-full bg-yellow-500"></div>

                            <div>

                                <h4 className="font-semibold">

                                    Current Department

                                </h4>

                                <p className="text-sm text-slate-500">

                                    {employee.department || "-"}

                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}