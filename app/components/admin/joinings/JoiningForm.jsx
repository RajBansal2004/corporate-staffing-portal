"use client";

import { useState } from "react";

export default function JoiningForm({
    offer,
    loading,
    onSubmit,
}) {

    const [form, setForm] = useState({

        joiningDate: "",

        reportingDate: "",

        reportingTime: "",

        reportingManager: "",

        reportingLocation: "",

        remarks: "",

    });

    function handleChange(e) {

        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

    }

    function handleSubmit(e) {

        e.preventDefault();

        if (!form.joiningDate) {
            return alert("Joining Date is required");
        }

        onSubmit(form);

    }

    return (

        <form
            onSubmit={handleSubmit}
            className="space-y-6"
        >

            {/* ==========================
                    Offer Information
            ========================== */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

                <h2 className="mb-6 text-xl font-bold text-slate-800">

                    Offer Information

                </h2>

                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                    <Info
                        label="Candidate"
                        value={
                            offer?.candidate?.user?.name
                        }
                    />

                    <Info
                        label="Client"
                        value={
                            offer?.client?.companyName
                        }
                    />

                    <Info
                        label="Job"
                        value={
                            offer?.job?.jobTitle
                        }
                    />

                    <Info
                        label="Department"
                        value={
                            offer?.department
                        }
                    />

                    <Info
                        label="Designation"
                        value={
                            offer?.designation
                        }
                    />

                    <Info
                        label="Employment Type"
                        value={
                            offer?.employmentType
                        }
                    />

                </div>

            </div>

            {/* ==========================
                    Joining Details
            ========================== */}

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

                <h2 className="mb-6 text-xl font-bold text-slate-800">

                    Joining Details

                </h2>

                <div className="grid gap-6 md:grid-cols-2">

                    <Input
                        required
                        label="Joining Date"
                        type="date"
                        name="joiningDate"
                        value={form.joiningDate}
                        onChange={handleChange}
                    />

                    <Input
                        label="Reporting Date"
                        type="date"
                        name="reportingDate"
                        value={form.reportingDate}
                        onChange={handleChange}
                    />

                    <Input
                        label="Reporting Time"
                        type="time"
                        name="reportingTime"
                        value={form.reportingTime}
                        onChange={handleChange}
                    />

                    <Input
                        label="Reporting Manager"
                        name="reportingManager"
                        value={form.reportingManager}
                        onChange={handleChange}
                    />

                    <div className="md:col-span-2">

                        <Input
                            label="Reporting Location"
                            name="reportingLocation"
                            value={form.reportingLocation}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="md:col-span-2">

                        <label className="mb-2 block text-sm font-semibold">

                            Remarks

                        </label>

                        <textarea

                            rows={5}

                            name="remarks"

                            value={form.remarks}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 p-3 outline-none focus:border-blue-500"

                        />

                    </div>

                </div>

            </div>

            {/* ==========================
                    Buttons
            ========================== */}

            <div className="flex justify-end gap-3">

                <button

                    type="button"

                    className="rounded-xl border border-slate-300 px-6 py-3"

                >

                    Cancel

                </button>

                <button

                    disabled={loading}

                    type="submit"

                    className="rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"

                >

                    {loading
                        ? "Creating..."
                        : "Generate Joining"}

                </button>

            </div>

        </form>

    );

}

/* ================================= */

function Info({

    label,

    value,

}) {

    return (

        <div>

            <p className="text-sm text-slate-500">

                {label}

            </p>

            <p className="mt-1 font-semibold text-slate-800">

                {value || "-"}

            </p>

        </div>

    );

}

/* ================================= */

function Input({

    label,

    ...props

}) {

    return (

        <div>

            <label className="mb-2 block text-sm font-semibold">

                {label}

            </label>

            <input

                {...props}

                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"

            />

        </div>

    );

}