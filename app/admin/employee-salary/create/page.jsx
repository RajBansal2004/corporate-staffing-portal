"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, IndianRupee } from "lucide-react";

import PageHeader from "../../../components/admin/common/PageHeader";
import EmployeeSalaryForm from "../../../components/admin/employees/sections/EmployeeSalaryForm";

export default function CreateEmployeeSalaryPage() {

    const router = useRouter();

    return (

        <div className="space-y-6">

            <PageHeader
                title="Assign Employee Salary"
                description="Assign salary structure to an employee."
                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },
                    {
                        label: "Employee Salary",
                        href: "/admin/employee-salary",
                    },
                    {
                        label: "Assign Salary",
                    },
                ]}
            />

            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

                <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-8 py-6">

                    {/* Left */}

                    <div className="flex items-center gap-4">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0D3B8E] shadow-sm">

                            <IndianRupee
                                size={28}
                                className="text-white"
                            />

                        </div>

                        <div>

                            <h2 className="text-2xl font-bold text-slate-800">
                                Employee Salary Assignment
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Assign salary structure and effective date for employee.
                            </p>

                        </div>

                    </div>

                    {/* Right */}

                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="
            inline-flex
            items-center
            gap-2
            rounded-xl
            border
            border-slate-300
            bg-white
            px-5
            py-2.5
            text-sm
            font-medium
            text-slate-700
            shadow-sm
            transition-all
            hover:border-[#0D3B8E]
            hover:bg-[#EEF4FF]
            hover:text-[#0D3B8E]
        "
                    >

                        <ArrowLeft size={18} />

                        Back

                    </button>

                </div>

                {/* Form */}

                <div className="bg-white p-8">

                    <EmployeeSalaryForm />

                </div>

            </div>

        </div>

    );

}