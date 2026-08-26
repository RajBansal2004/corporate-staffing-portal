"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Pencil, ArrowLeft, UserCircle2, IdCard, Building2, Briefcase, ShieldCheck } from "lucide-react";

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
            <div className="flex min-h-screen items-center justify-center bg-[#F5F7FB]">
                <div className="w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-8 shadow-xs text-center">
                    <h2 className="text-xl font-bold text-rose-600">
                        Unable to Load Profile
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">
                        {error}
                    </p>
                    <button
                        onClick={loadProfile}
                        className="mt-6 rounded-xl bg-[#0D3B8E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#092B6B] transition-colors shadow-2xs"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    if (!employee) {
        return (
            <div className="flex min-h-screen items-center justify-center text-slate-500 font-medium">
                Employee Not Found
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F5F7FB]">
            <div className="mx-auto max-w-7xl space-y-6">
                {/* ========================================================================= */}
                {/* 1. TOP PROFILE BANNER & INFO ROW                                          */}
                {/* ========================================================================= */}
                <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-white shadow-xs">
                    {/* Deep Blue Profile Banner */}
                    <div className="relative overflow-hidden bg-gradient-to-r from-[#072352] via-[#0D3B8E] to-[#1651B5] p-6 sm:p-8 lg:p-9 text-white">
                        {/* Decorative Glow */}
                        <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
                        <div className="absolute right-40 -bottom-10 h-48 w-48 rounded-full bg-blue-300/15 blur-3xl pointer-events-none" />

                        {/* Subtle Curved Wave Vector Background Layers */}
                        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
                            <svg
                                viewBox="0 0 1000 240"
                                fill="none"
                                preserveAspectRatio="none"
                                className="w-full h-full opacity-30"
                            >
                                <path
                                    d="M0,80 C200,160 380,30 600,120 C820,210 920,40 1000,90 L1000,240 L0,240 Z"
                                    fill="url(#profile-wave-1)"
                                />
                                <defs>
                                    <linearGradient id="profile-wave-1" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#0B3785" stopOpacity="0.4" />
                                        <stop offset="50%" stopColor="#1E67DC" stopOpacity="0.7" />
                                        <stop offset="100%" stopColor="#1250B8" stopOpacity="0.3" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>

                        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                            {/* Profile Info */}
                            <div className="flex flex-col sm:flex-row items-center sm:items-start lg:items-center gap-5 sm:gap-6 text-center sm:text-left">
                                <div className="relative h-24 w-24 sm:h-28 sm:w-28 lg:h-32 lg:w-32 overflow-hidden rounded-full border-4 border-white/90 shadow-xl shrink-0">
                                    <Image
                                        fill
                                        alt="Profile"
                                        className="object-cover"
                                        src={employee.profileImage || "/team.jpg"}
                                    />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs uppercase tracking-[3px] text-blue-200 font-semibold">
                                        Employee Portal
                                    </p>

                                    <h1 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                                        {employee.user?.name || "Employee Name"}
                                    </h1>

                                    <div className="mt-2.5 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 px-3.5 py-1 text-xs font-semibold text-white shadow-xs">
                                            {employee.designation || "Designation"} • {employee.department || "Department"}
                                        </span>
                                    </div>

                                    <p className="mt-2.5 max-w-xl text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                                        View and manage your personal information, employment details, salary information and documents.
                                    </p>
                                </div>
                            </div>

                            {/* Edit Button */}
                            <div className="flex justify-center lg:justify-end shrink-0">
                                <Link
                                    href="/employee/profile/edit"
                                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-bold text-[#0D3B8E] hover:bg-blue-50 shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02]"
                                >
                                    <Pencil size={17} />
                                    Edit Profile
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Employee Information Row */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 bg-slate-50/70 border-t border-slate-200/80 px-6 sm:px-8 py-4 sm:py-5">
                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                Employee Code
                            </p>
                            <h3 className="mt-1 text-sm sm:text-base font-bold text-slate-900">
                                {employee.employeeCode || "-"}
                            </h3>
                        </div>

                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                Department
                            </p>
                            <h3 className="mt-1 text-sm sm:text-base font-bold text-slate-900">
                                {employee.department || "-"}
                            </h3>
                        </div>

                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                Designation
                            </p>
                            <h3 className="mt-1 text-sm sm:text-base font-bold text-slate-900">
                                {employee.designation || "-"}
                            </h3>
                        </div>

                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                Status
                            </p>
                            <div className="mt-1">
                                <span
                                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-bold ${
                                        employee.status === "Active"
                                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                            : "bg-rose-50 text-rose-700 border border-rose-200"
                                    }`}
                                >
                                    <span className={`h-1.5 w-1.5 rounded-full ${employee.status === "Active" ? "bg-emerald-600" : "bg-rose-600"}`} />
                                    {employee.status || "Active"}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ========================================================================= */}
                {/* 2. PROFILE COMPLETION CARD                                                */}
                {/* ========================================================================= */}
                <ProfileCompletion employee={employee} />

                {/* ========================================================================= */}
                {/* 3. PROFILE STATS (Email, Phone, Department, Office)                      */}
                {/* ========================================================================= */}
                <ProfileStats employee={employee} />

                {/* ========================================================================= */}
                {/* 4. PERSONAL & EMPLOYMENT INFORMATION                                      */}
                {/* ========================================================================= */}
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-2 items-start">
                    <div>
                        <PersonalInformation employee={employee} />
                    </div>

                    <div>
                        <EmploymentInformation employee={employee} />
                    </div>
                </div>

                {/* ========================================================================= */}
                {/* 5. BANKING & EMERGENCY CONTACT                                            */}
                {/* ========================================================================= */}
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-2 items-stretch">
                    <div className="h-full">
                        <BankInformation employee={employee} />
                    </div>

                    <div className="h-full">
                        <EmergencyInformation employee={employee} />
                    </div>
                </div>

                {/* ========================================================================= */}
                {/* 6. ABOUT EMPLOYEE (Aadhaar, PAN, Qualification, Experience, Remarks)      */}
                {/* ========================================================================= */}
                <div className="overflow-hidden rounded-2xl sm:rounded-[20px] border border-slate-200/80 bg-white shadow-xs">
                    <div className="border-b border-slate-100 bg-slate-50/60 px-5 sm:px-6 py-3.5 sm:py-4">
                        <h2 className="text-base sm:text-[17px] font-bold text-[#0B2A66] tracking-tight">
                            About Employee
                        </h2>
                    </div>

                    <div className="p-5 sm:p-6 grid gap-3.5 sm:grid-cols-2">
                        <div className="rounded-xl border border-slate-100/90 bg-slate-50/50 p-3 sm:p-3.5 transition-all duration-200 hover:bg-[#EEF4FF]/30 hover:border-blue-100">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                Aadhaar Number
                            </p>
                            <p className="mt-1 text-sm font-bold text-[#0B2A66]">
                                {employee.aadhaarNumber || "-"}
                            </p>
                        </div>

                        <div className="rounded-xl border border-slate-100/90 bg-slate-50/50 p-3 sm:p-3.5 transition-all duration-200 hover:bg-[#EEF4FF]/30 hover:border-blue-100">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                PAN Number
                            </p>
                            <p className="mt-1 text-sm font-bold text-[#0B2A66]">
                                {employee.panNumber || "-"}
                            </p>
                        </div>

                        <div className="rounded-xl border border-slate-100/90 bg-slate-50/50 p-3 sm:p-3.5 transition-all duration-200 hover:bg-[#EEF4FF]/30 hover:border-blue-100">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                Qualification
                            </p>
                            <p className="mt-1 text-sm font-bold text-[#0B2A66]">
                                {employee.qualification || "-"}
                            </p>
                        </div>

                        <div className="rounded-xl border border-slate-100/90 bg-slate-50/50 p-3 sm:p-3.5 transition-all duration-200 hover:bg-[#EEF4FF]/30 hover:border-blue-100">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                Experience
                            </p>
                            <p className="mt-1 text-sm font-bold text-[#0B2A66]">
                                {employee.experience || "-"}
                            </p>
                        </div>

                        <div className="sm:col-span-2 rounded-xl border border-slate-100/90 bg-slate-50/50 p-3 sm:p-3.5 transition-all duration-200 hover:bg-[#EEF4FF]/30 hover:border-blue-100">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                Remarks
                            </p>
                            <p className="mt-1 text-sm font-medium text-slate-700 leading-relaxed">
                                {employee.remarks || "No remarks available."}
                            </p>
                        </div>
                    </div>
                </div>

                {/* ========================================================================= */}
                {/* 7. DOCUMENTS SECTION                                                      */}
                {/* ========================================================================= */}
                <Documents employee={employee} />

                {/* ========================================================================= */}
                {/* 8. ACCOUNT INFORMATION                                                    */}
                {/* ========================================================================= */}
                <div className="overflow-hidden rounded-2xl sm:rounded-[20px] border border-slate-200/80 bg-white shadow-xs">
                    <div className="border-b border-slate-100 bg-slate-50/60 px-5 sm:px-6 py-3.5 sm:py-4">
                        <h2 className="text-base sm:text-[17px] font-bold text-[#0B2A66] tracking-tight">
                            Account Information
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-500 font-medium">
                            Employee account & login details.
                        </p>
                    </div>

                    <div className="p-5 sm:p-6 grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
                        <div className="rounded-xl border border-slate-100/90 bg-slate-50/50 p-3 sm:p-3.5 transition-all duration-200 hover:bg-[#EEF4FF]/30 hover:border-blue-100">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                Full Name
                            </p>
                            <h3 className="mt-1 text-sm font-bold text-[#0B2A66] truncate">
                                {employee.user?.name || "-"}
                            </h3>
                        </div>

                        <div className="rounded-xl border border-slate-100/90 bg-slate-50/50 p-3 sm:p-3.5 transition-all duration-200 hover:bg-[#EEF4FF]/30 hover:border-blue-100">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                Email Address
                            </p>
                            <h3 className="mt-1 text-sm font-bold text-[#0B2A66] break-all">
                                {employee.user?.email || "-"}
                            </h3>
                        </div>

                        <div className="rounded-xl border border-slate-100/90 bg-slate-50/50 p-3 sm:p-3.5 transition-all duration-200 hover:bg-[#EEF4FF]/30 hover:border-blue-100">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                Mobile Number
                            </p>
                            <h3 className="mt-1 text-sm font-bold text-[#0B2A66]">
                                {employee.mobile || "-"}
                            </h3>
                        </div>

                        <div className="rounded-xl border border-slate-100/90 bg-slate-50/50 p-3 sm:p-3.5 transition-all duration-200 hover:bg-[#EEF4FF]/30 hover:border-blue-100">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                Account Status
                            </p>
                            <div className="mt-1">
                                <span
                                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-bold ${
                                        employee.status === "Active"
                                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                            : "bg-rose-50 text-rose-700 border border-rose-200"
                                    }`}
                                >
                                    <span className={`h-1.5 w-1.5 rounded-full ${employee.status === "Active" ? "bg-emerald-600" : "bg-rose-600"}`} />
                                    {employee.status || "-"}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ========================================================================= */}
                {/* 9. ACTIVITY TIMELINE                                                      */}
                {/* ========================================================================= */}
                <div className="overflow-hidden rounded-2xl sm:rounded-[20px] border border-slate-200/80 bg-white shadow-xs">
                    <div className="border-b border-slate-100 bg-slate-50/60 px-5 sm:px-6 py-3.5 sm:py-4">
                        <h2 className="text-base sm:text-[17px] font-bold text-[#0B2A66] tracking-tight">
                            Activity Timeline
                        </h2>
                    </div>

                    <div className="p-5 sm:p-6 space-y-5">
                        <div className="flex gap-4">
                            <div className="mt-1 h-3.5 w-3.5 rounded-full bg-emerald-500 shrink-0 shadow-xs ring-4 ring-emerald-50" />
                            <div>
                                <h4 className="text-sm font-bold text-[#0B2A66]">
                                    Employee Account Created
                                </h4>
                                <p className="text-xs text-slate-500 font-medium mt-0.5">
                                    Employee profile successfully created.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="mt-1 h-3.5 w-3.5 rounded-full bg-[#0D3B8E] shrink-0 shadow-xs ring-4 ring-blue-50" />
                            <div>
                                <h4 className="text-sm font-bold text-[#0B2A66]">
                                    Joined Company
                                </h4>
                                <p className="text-xs text-slate-500 font-medium mt-0.5">
                                    {employee.joiningDate
                                        ? new Date(employee.joiningDate).toLocaleDateString("en-IN", {
                                              day: "2-digit",
                                              month: "short",
                                              year: "numeric",
                                          })
                                        : "-"}
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="mt-1 h-3.5 w-3.5 rounded-full bg-amber-500 shrink-0 shadow-xs ring-4 ring-amber-50" />
                            <div>
                                <h4 className="text-sm font-bold text-[#0B2A66]">
                                    Current Department
                                </h4>
                                <p className="text-xs text-slate-500 font-medium mt-0.5">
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