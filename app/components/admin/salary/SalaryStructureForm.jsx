"use client";

import { Plus, Trash2, Save, Building2, MapPin } from "lucide-react";

export default function SalaryStructureForm({

    form,
    setForm,

    salaryHeads,

    clients,
    sites,

    saving,
    editing,

    grossSalary,
    monthlyCTC,
    annualCTC,

    onClientChange,

    onAddHead,
    onRemoveHead,
    onHeadChange,
    onSubmit,

}) {

    return (

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b border-slate-200 bg-slate-50 px-6 py-5">

                <h2 className="text-xl font-semibold text-slate-800">

                    {editing
                        ? "Update Salary Structure"
                        : "Create Salary Structure"}

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Configure salary structure with client, site and salary heads.

                </p>

            </div>

            {/* Body */}

            <div className="space-y-8 p-6">

                {/* =============================== */}

                {/* Basic Information */}

                {/* =============================== */}

                <div>

                    <h3 className="mb-5 text-lg font-semibold text-slate-800">

                        Basic Information

                    </h3>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                        {/* Structure Name */}

                        <div>

                            <label className="mb-2 block text-sm font-medium text-slate-700">

                                Structure Name <span className="text-red-500">*</span>

                            </label>

                            <input

                                type="text"

                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-500"

                                placeholder="Office Staff Salary Structure"

                                value={form.structureName}

                                onChange={(e) =>

                                    setForm({

                                        ...form,

                                        structureName: e.target.value,

                                    })

                                }

                            />

                        </div>

                        {/* Client */}

                        <div>

                            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                                <Building2 size={16} />
                                Client
                                <span className="text-red-500">*</span>
                            </label>

                            <select
                                value={form.client}
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
                                onChange={(e) => {

                                    const clientId = e.target.value;

                                    setForm((prev) => ({
                                        ...prev,
                                        client: clientId,
                                        site: "",
                                    }));

                                    onClientChange(clientId);

                                }}
                            >

                                <option value="">
                                    Select Client
                                </option>

                                {clients?.map((client) => (

                                    <option
                                        key={client._id}
                                        value={client._id}
                                    >
                                        {client.companyName}
                                    </option>

                                ))}

                            </select>

                        </div>

                        {/* Site */}

                        <div>

                            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">

                                <MapPin size={16} />

                                Site

                                <span className="text-red-500">*</span>

                            </label>

                            <select

                                value={form.site}

                                disabled={!form.client}

                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition disabled:bg-slate-100 focus:border-indigo-500"

                                onChange={(e) =>

                                    setForm({

                                        ...form,

                                        site: e.target.value,

                                    })

                                }

                            >

                                <option value="">

                                    Select Site

                                </option>

                                {(sites || []).map((site) => (

                                    <option

                                        key={site._id}

                                        value={site._id}

                                    >

                                        {site.siteName}

                                    </option>

                                ))}

                            </select>

                        </div>

                        {/* Department */}

                        <div>

                            <label className="mb-2 block text-sm font-medium text-slate-700">

                                Department

                            </label>

                            <input

                                type="text"

                                placeholder="Administration"

                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-500"

                                value={form.department}

                                onChange={(e) =>

                                    setForm({

                                        ...form,

                                        department: e.target.value,

                                    })

                                }

                            />

                        </div>

                        {/* Designation */}

                        <div>

                            <label className="mb-2 block text-sm font-medium text-slate-700">

                                Designation

                            </label>

                            <input

                                type="text"

                                placeholder="Office Executive"

                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-500"

                                value={form.designation}

                                onChange={(e) =>

                                    setForm({

                                        ...form,

                                        designation: e.target.value,

                                    })

                                }

                            />

                        </div>

                    </div>

                </div>

                {/* ========= PART 2 STARTS FROM HERE ========= */}
                {/* =============================== */}
                {/* Salary Heads */}
                {/* =============================== */}

                <div>

                    <div className="mb-5 flex items-center justify-between">

                        <div>

                            <h3 className="text-lg font-semibold text-slate-800">

                                Salary Heads

                            </h3>

                            <p className="text-sm text-slate-500">

                                Add earnings, deductions and employer contributions.

                            </p>

                        </div>

                        <button
                            type="button"
                            onClick={onAddHead}
                            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
                        >
                            <Plus size={18} />
                            Add Head
                        </button>

                    </div>

                    <div className="overflow-x-auto rounded-xl border border-slate-200">

                        <table className="min-w-full">

                            <thead className="bg-slate-100">

                                <tr>

                                    <th className="px-4 py-3 text-left text-sm font-semibold">

                                        Salary Head

                                    </th>

                                    <th className="px-4 py-3 text-left text-sm font-semibold">

                                        Type

                                    </th>

                                    <th className="px-4 py-3 text-left text-sm font-semibold">

                                        Amount

                                    </th>

                                    <th className="px-4 py-3 text-center text-sm font-semibold">

                                        Action

                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {form.salaryHeads.map((row, index) => {

                                    const selectedHead = salaryHeads.find(
                                        (item) => item._id === row.head
                                    );

                                    return (

                                        <tr
                                            key={index}
                                            className="border-t border-slate-200"
                                        >

                                            {/* Salary Head */}

                                            <td className="px-4 py-3">

                                                <select

                                                    value={row.head}

                                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"

                                                    onChange={(e) => {

                                                        const selectedId =
                                                            e.target.value;

                                                        const alreadySelected =
                                                            form.salaryHeads.some(
                                                                (head, i) =>
                                                                    i !== index &&
                                                                    head.head ===
                                                                    selectedId
                                                            );

                                                        if (
                                                            alreadySelected
                                                        ) {
                                                            alert(
                                                                "This Salary Head is already selected."
                                                            );
                                                            return;
                                                        }

                                                        onHeadChange(
                                                            index,
                                                            "head",
                                                            selectedId
                                                        );
                                                    }}

                                                >

                                                    <option value="">

                                                        Select Salary Head

                                                    </option>

                                                    {salaryHeads.map((head) => (

                                                        <option
                                                            key={head._id}
                                                            value={head._id}
                                                        >

                                                            {head.headName}

                                                        </option>

                                                    ))}

                                                </select>

                                            </td>

                                            {/* Type */}

                                            <td className="px-4 py-3">

                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-semibold

                                                    ${selectedHead?.headType ===
                                                            "Earning"
                                                            ? "bg-green-100 text-green-700"
                                                            : selectedHead?.headType ===
                                                                "Deduction"
                                                                ? "bg-red-100 text-red-700"
                                                                : "bg-blue-100 text-blue-700"
                                                        }`}
                                                >

                                                    {selectedHead?.headType ||
                                                        "--"}

                                                </span>

                                            </td>

                                            {/* Amount */}

                                            <td className="px-4 py-3">

                                                <input

                                                    type="number"

                                                    min="0"

                                                    value={row.amount}

                                                    className="w-36 rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"

                                                    onChange={(e) =>
                                                        onHeadChange(
                                                            index,
                                                            "amount",
                                                            Number(
                                                                e.target.value
                                                            )
                                                        )
                                                    }

                                                />

                                            </td>

                                            {/* Remove */}

                                            <td className="px-4 py-3 text-center">

                                                <button

                                                    type="button"

                                                    disabled={
                                                        form.salaryHeads
                                                            .length === 1
                                                    }

                                                    onClick={() =>
                                                        onRemoveHead(index)
                                                    }

                                                    className="rounded-lg p-2 text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"

                                                >

                                                    <Trash2 size={18} />

                                                </button>

                                            </td>

                                        </tr>

                                    );

                                })}

                            </tbody>

                        </table>

                    </div>

                </div>

                {/* ========= PART 3 STARTS FROM HERE ========= */}
                {/* =============================== */}
                {/* Salary Summary */}
                {/* =============================== */}

                <div>

                    <h3 className="mb-5 text-lg font-semibold text-slate-800">

                        Salary Summary

                    </h3>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

                        {/* Gross Salary */}

                        <div className="rounded-xl border border-green-200 bg-green-50 p-5">

                            <p className="text-sm text-green-700">

                                Gross Salary

                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-green-700">

                                ₹ {grossSalary.toLocaleString()}

                            </h2>

                        </div>

                        {/* Monthly CTC */}

                        <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">

                            <p className="text-sm text-blue-700">

                                Monthly CTC

                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-blue-700">

                                ₹ {monthlyCTC.toLocaleString()}

                            </h2>

                        </div>

                        {/* Annual CTC */}

                        <div className="rounded-xl border border-purple-200 bg-purple-50 p-5">

                            <p className="text-sm text-purple-700">

                                Annual CTC

                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-purple-700">

                                ₹ {annualCTC.toLocaleString()}

                            </h2>

                        </div>

                    </div>

                </div>

                {/* =============================== */}
                {/* Remarks */}
                {/* =============================== */}

                <div>

                    <label className="mb-2 block text-sm font-medium text-slate-700">

                        Remarks

                    </label>

                    <textarea

                        rows={4}

                        placeholder="Write remarks if required..."

                        value={form.remarks}

                        onChange={(e) =>
                            setForm({
                                ...form,
                                remarks: e.target.value,
                            })
                        }

                        className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-500"

                    />

                </div>

                {/* =============================== */}
                {/* Action Buttons */}
                {/* =============================== */}

                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-6">

                    <button

                        type="button"

                        onClick={() =>
                            setForm({

                                structureName: "",

                                client: "",

                                site: "",

                                department: "",

                                designation: "",

                                remarks: "",

                                salaryHeads: [

                                    {

                                        head: "",

                                        amount: 0,

                                    },

                                ],

                            })
                        }

                        className="rounded-lg border border-slate-300 px-6 py-3 font-medium text-slate-700 transition hover:bg-slate-100"

                    >

                        Reset

                    </button>

                    <button

                        type="button"

                        disabled={saving}

                        onClick={onSubmit}

                        className="flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"

                    >

                        <Save size={18} />

                        {saving
                            ? "Saving..."
                            : editing
                                ? "Update Structure"
                                : "Save Structure"}

                    </button>

                </div>

            </div>

        </div>

    );

}