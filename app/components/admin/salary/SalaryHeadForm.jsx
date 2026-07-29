"use client";

import { Save, RotateCcw } from "lucide-react";

export default function SalaryHeadForm({

    form,
    setForm,

    saving,
    editing,

    onSubmit,
    resetForm,

}) {

    const updateField = (field, value) => {

        setForm((prev) => ({

            ...prev,

            [field]: value,

        }));

    };

    return (

        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b border-slate-200 px-6 py-4">

                <h2 className="text-lg font-semibold text-slate-800">

                    {editing ? "Update Salary Head" : "Create Salary Head"}

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Configure earning, deduction and employer contribution heads.

                </p>

            </div>

            {/* Body */}

            <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2 lg:grid-cols-3">

                {/* Head Name */}

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        Head Name

                    </label>

                    <input

                        type="text"

                        value={form.headName}

                        onChange={(e) =>

                            updateField("headName", e.target.value)

                        }

                        placeholder="Basic Salary"

                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-blue-500"

                    />

                </div>

                {/* Head Type */}

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        Head Type

                    </label>

                    <select

                        value={form.headType}

                        onChange={(e) =>

                            updateField("headType", e.target.value)

                        }

                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5"

                    >

                        <option value="Earning">

                            Earning

                        </option>

                        <option value="Deduction">

                            Deduction

                        </option>

                        <option value="Employer Contribution">

                            Employer Contribution

                        </option>

                    </select>

                </div>

                {/* Calculation */}

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        Calculation Type

                    </label>

                    <select

                        value={form.calculationType}

                        onChange={(e) =>

                            updateField("calculationType", e.target.value)

                        }

                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5"

                    >

                        <option value="Fixed">

                            Fixed

                        </option>

                        <option value="Percentage">

                            Percentage

                        </option>

                    </select>

                </div>

                {/* Default Amount */}

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        Default Amount

                    </label>

                    <input

                        type="number"

                        value={form.calculationValue}

                        onChange={(e) =>

                            updateField("calculationValue", Number(e.target.value))

                        }

                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5"

                    />

                </div>

                {/* Sort */}

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        Sort Order

                    </label>

                    <input

                        type="number"

                        value={form.sortOrder}

                        onChange={(e) =>

                            updateField("sortOrder", e.target.value)

                        }

                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5"

                    />

                </div>

                {/* Status */}

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        Status

                    </label>

                    <select

                        value={form.status}

                        onChange={(e) =>

                            updateField("status", e.target.value)

                        }

                        className="w-full rounded-lg border border-slate-300 px-3 py-2.5"

                    >

                        <option value="Active">

                            Active

                        </option>

                        <option value="Inactive">

                            Inactive

                        </option>

                    </select>

                </div>

            </div>

            {/* Taxable */}

            <div className="border-t border-slate-200 px-6 py-5">

                <label className="flex items-center gap-3">

                    <input

                        type="checkbox"

                        checked={form.taxable}

                        onChange={(e) =>

                            updateField("taxable", e.target.checked)

                        }

                        className="h-5 w-5"

                    />

                    <span className="font-medium">

                        Taxable Salary Head

                    </span>

                </label>

            </div>

            {/* Footer */}

            <div className="flex justify-end gap-3 border-t border-slate-200 px-6 py-4">

                {editing && (

                    <button

                        onClick={resetForm}

                        className="flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5"

                    >

                        <RotateCcw size={18} />

                        Cancel

                    </button>

                )}

                <button

                    onClick={onSubmit}

                    disabled={saving}

                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-white hover:bg-blue-700"

                >

                    <Save size={18} />

                    {saving

                        ? "Saving..."

                        : editing

                        ? "Update Salary Head"

                        : "Save Salary Head"}

                </button>

            </div>

        </div>

    );

}