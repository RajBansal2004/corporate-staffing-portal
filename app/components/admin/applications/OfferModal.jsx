"use client";

import { useEffect, useState } from "react";

import {
    X,
    IndianRupee,
    CalendarDays,
    Briefcase,
    Building2,
    MapPin,
    User,
    FileText,
    Clock3
} from "lucide-react";

const initialState = {

    salary: "",

    designation: "",

    department: "",

    salaryType: "Monthly",

    joiningDate: "",

    workLocation: "",

    reportingManager: "",

    probationPeriod: 6,

    employmentType: "Contract",

    remarks: "",

};

export default function OfferModal({

    open,

    onClose,

    onSubmit,

    loading = false,

    application,

}) {

    const [form, setForm] = useState(initialState);

    useEffect(() => {

        if (!application) {

            setForm(initialState);

            return;

        }

        setForm({

            salary: application.offeredSalary || "",

            designation:
                application?.job?.jobTitle ||
                application?.requirement?.jobTitle ||
                "",

            department:
                application?.requirement?.department ||
                "",

            salaryType: "Monthly",

            joiningDate:
                application.joiningDate
                    ? new Date(application.joiningDate)
                        .toISOString()
                        .slice(0, 10)
                    : "",

            workLocation: "",

            reportingManager: "",

            probationPeriod: 6,

            employmentType: "Contract",

            remarks: ""

        });

    }, [application]);

    if (!open) return null;

    function handleChange(e) {

        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    function handleSubmit(e) {

        e.preventDefault();

        onSubmit({

            salary: Number(form.salary),

            designation: form.designation,

            department: form.department,

            salaryType: form.salaryType,

            joiningDate: form.joiningDate,

            workLocation: form.workLocation,

            reportingManager: form.reportingManager,

            probationPeriod: Number(form.probationPeriod),

            employmentType: form.employmentType,

            remarks: form.remarks,

        });
    }

    return (

        <div className="fixed inset-0 z-[9999] overflow-y-auto bg-black/50 backdrop-blur-sm">

            <div className="flex min-h-full items-center justify-center p-6">


                <div
                    className="
        w-full
        max-w-5xl
        rounded-2xl
        bg-white
        shadow-2xl
        max-h-[90vh]
        overflow-hidden
    "
                >

                    {/* Header */}

                    <div className="flex items-center justify-between border-b px-6 py-5">

                        <div>

                            <h2 className="text-2xl font-bold text-slate-800">

                                Release Offer

                            </h2>

                            <p className="mt-1 text-sm text-slate-500">

                                Fill offer details before generating the offer.

                            </p>

                        </div>

                        <button

                            onClick={onClose}

                            className="rounded-lg p-2 hover:bg-slate-100"

                        >

                            <X size={22} />

                        </button>

                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="max-h-[calc(90vh-90px)] overflow-y-auto p-6 space-y-6"
                    >

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {/* Offered Salary */}

                            <div>

                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold">

                                    <IndianRupee size={16} />

                                    Offered Salary

                                </label>

                                <input
                                    type="number"
                                    required
                                    min={0}
                                    name="salary"
                                    value={form.salary}
                                    onChange={handleChange}
                                    placeholder="Enter Offered Salary"
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E] focus:ring-2 focus:ring-blue-100"
                                />

                            </div>

                            {/* Designation */}

                            <div>

                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold">

                                    <Briefcase size={16} />

                                    Designation

                                </label>

                                <input
                                    type="text"
                                    required
                                    name="designation"
                                    value={form.designation}
                                    onChange={handleChange}
                                    placeholder="Software Engineer"
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E] focus:ring-2 focus:ring-blue-100"
                                />

                            </div>

                            {/* Department */}

                            <div>

                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold">

                                    <Building2 size={16} />

                                    Department

                                </label>

                                <input
                                    type="text"
                                    name="department"
                                    value={form.department}
                                    onChange={handleChange}
                                    placeholder="Development"
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E] focus:ring-2 focus:ring-blue-100"
                                />

                            </div>

                            {/* Salary Type */}

                            <div>

                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold">

                                    <IndianRupee size={16} />

                                    Salary Type

                                </label>

                                <select
                                    name="salaryType"
                                    value={form.salaryType}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E] focus:ring-2 focus:ring-blue-100"
                                >

                                    <option value="Monthly">Monthly</option>

                                    <option value="CTC">CTC</option>

                                    <option value="Yearly">Yearly</option>

                                    <option value="Hourly">Hourly</option>

                                </select>

                            </div>

                            {/* Joining Date */}

                            <div>

                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold">

                                    <CalendarDays size={16} />

                                    Joining Date

                                </label>

                                <input
                                    type="date"
                                    required
                                    name="joiningDate"
                                    value={form.joiningDate}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E] focus:ring-2 focus:ring-blue-100"
                                />

                            </div>

                            {/* Work Location */}

                            <div>

                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold">

                                    <MapPin size={16} />

                                    Work Location

                                </label>

                                <input
                                    type="text"
                                    name="workLocation"
                                    value={form.workLocation}
                                    onChange={handleChange}
                                    placeholder="Indore"
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E] focus:ring-2 focus:ring-blue-100"
                                />

                            </div>

                            {/* Reporting Manager */}

                            <div>

                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold">

                                    <User size={16} />

                                    Reporting Manager

                                </label>

                                <input
                                    type="text"
                                    name="reportingManager"
                                    value={form.reportingManager}
                                    onChange={handleChange}
                                    placeholder="Manager Name"
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E] focus:ring-2 focus:ring-blue-100"
                                />

                            </div>

                            {/* Probation */}

                            <div>

                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold">

                                    <Clock3 size={16} />

                                    Probation (Months)

                                </label>

                                <input
                                    type="number"
                                    min={0}
                                    name="probationPeriod"
                                    value={form.probationPeriod}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E] focus:ring-2 focus:ring-blue-100"
                                />

                            </div>

                            {/* Employment Type */}

                            <div>

                                <label className="mb-2 text-sm font-semibold block">

                                    Employment Type

                                </label>

                                <select
                                    name="employmentType"
                                    value={form.employmentType}
                                    onChange={handleChange}
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E] focus:ring-2 focus:ring-blue-100"
                                >

                                    <option value="Permanent">Permanent</option>

                                    <option value="Contract">Contract</option>

                                    <option value="Temporary">Temporary</option>

                                    <option value="Intern">Intern</option>

                                </select>

                            </div>

                        </div>

                        {/* Remarks */}

                        <div>

                            <label className="mb-2 flex items-center gap-2 text-sm font-semibold">

                                <FileText size={16} />

                                Remarks

                            </label>

                            <textarea
                                rows={4}
                                name="remarks"
                                value={form.remarks}
                                onChange={handleChange}
                                placeholder="Additional Notes..."
                                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none resize-none focus:border-[#0D3B8E] focus:ring-2 focus:ring-blue-100"
                            />

                        </div>
                        {/* Footer */}

                        <div className="flex items-center justify-end gap-3 border-t pt-6">

                            <button
                                type="button"
                                onClick={onClose}
                                className="rounded-xl border border-slate-300 px-6 py-3 font-medium hover:bg-slate-100"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={loading}
                                className="rounded-xl bg-[#0D3B8E] px-8 py-3 font-semibold text-white transition hover:bg-[#1149ab] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {
                                    loading
                                        ? "Generating Offer..."
                                        : "Generate Offer"
                                }
                            </button>

                        </div>

                    </form>

                </div>
            </div>
        </div>

    );

}