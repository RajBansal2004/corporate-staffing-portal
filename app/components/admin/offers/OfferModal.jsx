"use client";

import { useEffect, useState } from "react";

import {

    X,

    Briefcase,

    IndianRupee,

    CalendarDays,

    MapPin,

    User,

    Building2,

    Clock3,

    FileText,

} from "lucide-react";

const initialState = {

    designation: "",

    department: "",

    offeredSalary: "",

    salaryType: "Monthly",

    joiningDate: "",

    workLocation: "",

    reportingManager: "",

    probationPeriod: 6,

    employmentType: "Permanent",

    remarks: "",

};

export default function OfferModal({

    open,

    onClose,

    onSubmit,

    loading = false,

    offer,

}) {

    const [form, setForm] = useState(initialState);

    useEffect(() => {

        if (!open) {

            setForm(initialState);

            return;

        }

        if (offer) {

            setForm({

                designation:

                    offer.designation || "",

                department:

                    offer.department || "",

                offeredSalary:

                    offer.offeredSalary || "",

                salaryType:

                    offer.salaryType ||

                    "Monthly",

                joiningDate:

                    offer.joiningDate

                        ? new Date(

                              offer.joiningDate

                          )

                              .toISOString()

                              .slice(0, 10)

                        : "",

                workLocation:

                    offer.workLocation ||

                    "",

                reportingManager:

                    offer.reportingManager ||

                    "",

                probationPeriod:

                    offer.probationPeriod ||

                    6,

                employmentType:

                    offer.employmentType ||

                    "Permanent",

                remarks:

                    offer.remarks ||

                    "",

            });

        }

    }, [

        open,

        offer,

    ]);

    if (!open) return null;

    function handleChange(e) {

        const {

            name,

            value,

        } = e.target;

        setForm(prev => ({

            ...prev,

            [name]: value,

        }));

    }

    function submit(e) {

        e.preventDefault();

        onSubmit(form);

    }

    return (

        <div className="fixed inset-0 z-[999] bg-black/50 backdrop-blur-sm overflow-y-auto">

            <div className="flex min-h-screen items-start justify-center py-10 px-4">

                <div className="w-full max-w-3xl rounded-3xl bg-white shadow-2xl">

                    {/* Header */}

                    <div className="flex items-center justify-between border-b px-7 py-5">

                        <div>

                            <h2 className="text-2xl font-bold">

                                {

                                    offer

                                        ? "Update Offer"

                                        : "Create Offer"

                                }

                            </h2>

                            <p className="mt-1 text-sm text-slate-500">

                                Manage offer information

                            </p>

                        </div>

                        <button

                            onClick={onClose}

                            className="rounded-xl p-2 hover:bg-slate-100"

                        >

                            <X size={22} />

                        </button>

                    </div>

                    <form

                        onSubmit={submit}

                        className="space-y-6 p-7"
                    >
                                                {/* Row 1 */}

                        <div className="grid gap-5 md:grid-cols-2">

                            <div>

                                <label className="mb-2 flex items-center gap-2 font-medium">

                                    <Briefcase size={17} />

                                    Designation

                                </label>

                                <input

                                    name="designation"

                                    value={form.designation}

                                    onChange={handleChange}

                                    required

                                    className="w-full rounded-xl border px-4 py-3"

                                    placeholder="Software Engineer"

                                />

                            </div>

                            <div>

                                <label className="mb-2 flex items-center gap-2 font-medium">

                                    <Building2 size={17} />

                                    Department

                                </label>

                                <input

                                    name="department"

                                    value={form.department}

                                    onChange={handleChange}

                                    className="w-full rounded-xl border px-4 py-3"

                                    placeholder="IT Department"

                                />

                            </div>

                        </div>

                        {/* Row 2 */}

                        <div className="grid gap-5 md:grid-cols-2">

                            <div>

                                <label className="mb-2 flex items-center gap-2 font-medium">

                                    <IndianRupee size={17} />

                                    Offered Salary

                                </label>

                                <input

                                    type="number"

                                    name="offeredSalary"

                                    value={form.offeredSalary}

                                    onChange={handleChange}

                                    required

                                    className="w-full rounded-xl border px-4 py-3"

                                    placeholder="25000"

                                />

                            </div>

                            <div>

                                <label className="mb-2 font-medium block">

                                    Salary Type

                                </label>

                                <select

                                    name="salaryType"

                                    value={form.salaryType}

                                    onChange={handleChange}

                                    className="w-full rounded-xl border px-4 py-3"

                                >

                                    <option value="Monthly">

                                        Monthly

                                    </option>

                                    <option value="CTC">

                                        CTC

                                    </option>

                                    <option value="Yearly">

                                        Yearly

                                    </option>

                                    <option value="Hourly">

                                        Hourly

                                    </option>

                                </select>

                            </div>

                        </div>

                        {/* Row 3 */}

                        <div className="grid gap-5 md:grid-cols-2">

                            <div>

                                <label className="mb-2 flex items-center gap-2 font-medium">

                                    <CalendarDays size={17} />

                                    Joining Date

                                </label>

                                <input

                                    type="date"

                                    name="joiningDate"

                                    value={form.joiningDate}

                                    onChange={handleChange}

                                    className="w-full rounded-xl border px-4 py-3"

                                />

                            </div>

                            <div>

                                <label className="mb-2 flex items-center gap-2 font-medium">

                                    <MapPin size={17} />

                                    Work Location

                                </label>

                                <input

                                    name="workLocation"

                                    value={form.workLocation}

                                    onChange={handleChange}

                                    className="w-full rounded-xl border px-4 py-3"

                                    placeholder="Bhopal"

                                />

                            </div>

                        </div>

                        {/* Row 4 */}

                        <div className="grid gap-5 md:grid-cols-2">

                            <div>

                                <label className="mb-2 flex items-center gap-2 font-medium">

                                    <User size={17} />

                                    Reporting Manager

                                </label>

                                <input

                                    name="reportingManager"

                                    value={form.reportingManager}

                                    onChange={handleChange}

                                    className="w-full rounded-xl border px-4 py-3"

                                    placeholder="Rahul Sharma"

                                />

                            </div>

                            <div>

                                <label className="mb-2 flex items-center gap-2 font-medium">

                                    <Clock3 size={17} />

                                    Probation (Months)

                                </label>

                                <input

                                    type="number"

                                    name="probationPeriod"

                                    value={form.probationPeriod}

                                    onChange={handleChange}

                                    className="w-full rounded-xl border px-4 py-3"

                                />

                            </div>

                        </div>
                        
                                            {/* Employment Type */}

                        <div>

                            <label className="mb-2 block font-medium">

                                Employment Type

                            </label>

                            <select

                                name="employmentType"

                                value={form.employmentType}

                                onChange={handleChange}

                                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                            >

                                <option value="Permanent">

                                    Permanent

                                </option>

                                <option value="Contract">

                                    Contract

                                </option>

                                <option value="Temporary">

                                    Temporary

                                </option>

                                <option value="Intern">

                                    Intern

                                </option>

                            </select>

                        </div>

                        {/* Remarks */}

                        <div>

                            <label className="mb-2 flex items-center gap-2 font-medium">

                                <FileText size={17} />

                                Remarks

                            </label>

                            <textarea

                                rows={4}

                                name="remarks"

                                value={form.remarks}

                                onChange={handleChange}

                                placeholder="Additional remarks..."

                                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                            />

                        </div>

                        {/* Footer */}

                        <div className="flex justify-end gap-3 border-t pt-6">

                            <button

                                type="button"

                                onClick={onClose}

                                className="rounded-xl border border-slate-300 px-6 py-3 font-semibold hover:bg-slate-100"

                            >

                                Cancel

                            </button>

                            <button

                                type="submit"

                                disabled={loading}

                                className="rounded-xl bg-[#0D3B8E] px-7 py-3 font-semibold text-white hover:bg-[#082F74] disabled:cursor-not-allowed disabled:opacity-50"

                            >

                                {

                                    loading

                                        ? "Saving..."

                                        : offer

                                            ? "Update Offer"

                                            : "Create Offer"

                                }

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

}