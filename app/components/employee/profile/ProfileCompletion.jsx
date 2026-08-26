"use client";

import { CheckCircle2 } from "lucide-react";

export default function ProfileCompletion({
    employee
}) {
    if (!employee) return null;

    let completed = 0;

    const fields = [
        employee.profileImage,
        employee.user?.email,
        employee.mobile,
        employee.department,
        employee.designation,
        employee.gender,
        employee.dob,
        employee.bankName,
        employee.accountNumber,
        employee.ifsc,
        employee.currentAddress,
        employee.emergencyContact
    ];

    fields.forEach(field => {
        if (field) completed++;
    });

    const percent = Math.round((completed / fields.length) * 100);

    return (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2">
                        <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                            Profile Completion
                        </h2>
                        {percent === 100 && (
                            <CheckCircle2 size={18} className="text-emerald-600" />
                        )}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500 font-medium">
                        Complete your profile information for verified status.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-slate-500">
                        {completed} of {fields.length} completed
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-extrabold text-[#0D3B8E] bg-[#EEF4FF] border border-[#0D3B8E]/15">
                        {percent}%
                    </span>
                </div>
            </div>

            {/* Progress Track */}
            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0D3B8E] via-[#1E4ED8] to-[#2563EB] transition-all duration-500 ease-out"
                    style={{
                        width: `${percent}%`
                    }}
                />
            </div>
        </div>
    );
}