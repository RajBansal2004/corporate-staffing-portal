"use client";

import { useEffect, useState } from "react";
import {
    Building2,
    Info,
    MapPinned,
    Phone,
    FileText,
    XCircle,
    Save,
} from "lucide-react";
const initialState = {
    branchName: "",
    branchType: "Branch Office",
    email: "",
    phone: "",
    gstNumber: "",
    panNumber: "",
    address: "",
    city: "",
    state: "",
    country: "India",
    pincode: "",
    openingDate: "",
    status: "Active",
    remarks: "",
};

export default function BranchForm({
    defaultValues = {},
    loading = false,
    onSubmit,
}) {

    const [form, setForm] = useState(initialState);

    useEffect(() => {
    if (defaultValues && Object.keys(defaultValues).length > 0) {
        setForm({
            ...initialState,
            ...defaultValues,
        });
    }
}, [defaultValues]);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

    };

    const submit = (e) => {

        e.preventDefault();

        onSubmit(form);

    };

    return (

        <form
            onSubmit={submit}
            className="space-y-6"
        >
            <div className="rounded-3xl border border-[#EEF4FF] bg-gradient-to-r from-[#071A45] via-[#123E91] to-[#1F5ED8] p-8 text-white shadow-xl shadow-indigo-900/30">

                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">

                    <div>

                        <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1 text-sm">

                            <Building2 size={16} />

                            Organization Management

                        </div>

                        <h1 className="mt-4 text-3xl font-bold">

                            Branch Information

                        </h1>

                        <p className="mt-3 max-w-3xl text-blue-100">

                            Create and manage your company branches, regional offices,
                            operational sites and corporate locations.

                        </p>

                    </div>

                    <div className="flex justify-end lg:self-start">

                        <div className="inline-flex items-center gap-2.5 rounded-full bg-white/15 px-5 py-2.5 text-sm font-semibold text-white shadow-lg ring-1 ring-white/25 backdrop-blur">

                            <span className="relative flex h-2.5 w-2.5">

                                {form.status === "Active" && (
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                )}

                                <span
                                    className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                                        form.status === "Active"
                                            ? "bg-emerald-400"
                                            : form.status === "Inactive"
                                                ? "bg-rose-400"
                                                : "bg-slate-300"
                                    }`}
                                />

                            </span>

                            {form.status || "Active"}

                        </div>

                    </div>

                </div>

            </div>
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b bg-slate-50 px-8 py-5">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0D3B8E] text-white">

                        <Info size={20} />

                    </div>

                    <div>

                        <h2 className="text-xl font-semibold text-slate-800">

                            Basic Information

                        </h2>

                        <p className="text-sm text-slate-500">

                            Basic details about the branch.

                        </p>

                    </div>

                </div>

                <div className="grid grid-cols-1 gap-6 p-8 lg:grid-cols-2"><div>

                    <label className="mb-2 block text-sm font-semibold text-slate-700">

                        Branch Name <span className="text-red-500">*</span>

                    </label>

                    <input
                        name="branchName"
                        value={form.branchName}
                        onChange={handleChange}
                        placeholder="Enter Branch Name"
                        required
                        className="h-12 w-full rounded-xl border border-slate-300 px-4 outline-none transition focus:border-[#0D3B8E] focus:ring-4 focus:ring-blue-100"
                    />

                </div>
                    <div>

                        <label className="mb-2 block text-sm font-semibold text-slate-700">

                            Branch Type

                        </label>

                        <select
                            name="branchType"
                            value={form.branchType}
                            onChange={handleChange}
                            className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 outline-none transition focus:border-[#0D3B8E] focus:ring-4 focus:ring-blue-100"
                        >

                            <option value="Head Office">

                                Head Office

                            </option>

                            <option value="Regional Office">

                                Regional Office

                            </option>

                            <option value="Branch Office">

                                Branch Office

                            </option>

                            <option value="Site Office">

                                Site Office

                            </option>

                        </select>

                    </div>
                </div>

            </div>
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b bg-slate-50 px-8 py-5">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-600 text-white">

                        <Phone size={20} />

                    </div>

                    <div>

                        <h2 className="text-xl font-semibold text-slate-800">
                            Contact Information
                        </h2>

                        <p className="text-sm text-slate-500">
                            Official contact details of this branch.
                        </p>

                    </div>

                </div>

                <div className="grid grid-cols-1 gap-6 p-8 lg:grid-cols-2"><div>

                    <label className="mb-2 block text-sm font-semibold text-slate-700">

                        Email Address

                    </label>

                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="branch@company.com"
                        className="h-12 w-full rounded-xl border border-slate-300 px-4 transition focus:border-[#0D3B8E] focus:ring-4 focus:ring-blue-100"
                    />

                </div>
                    <div>

                        <label className="mb-2 block text-sm font-semibold text-slate-700">

                            Contact Number

                        </label>

                        <input
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+91 XXXXX XXXXX"
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 transition focus:border-[#0D3B8E] focus:ring-4 focus:ring-blue-100"
                        />

                    </div>
                    <div>

                        <label className="mb-2 block text-sm font-semibold text-slate-700">

                            GST Number

                        </label>

                        <input
                            name="gstNumber"
                            value={form.gstNumber}
                            onChange={handleChange}
                            placeholder="23ABCDE1234F1Z5"
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 transition focus:border-[#0D3B8E] focus:ring-4 focus:ring-blue-100"
                        />

                    </div>
                    <div>

                        <label className="mb-2 block text-sm font-semibold text-slate-700">

                            PAN Number

                        </label>

                        <input
                            name="panNumber"
                            value={form.panNumber}
                            onChange={handleChange}
                            placeholder="ABCDE1234F"
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 transition focus:border-[#0D3B8E] focus:ring-4 focus:ring-blue-100"
                        />

                    </div>
                </div>

            </div>
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                <div className="flex items-center gap-3 border-b bg-slate-50 px-8 py-5">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-white">

                        <MapPinned size={20} />

                    </div>

                    <div>

                        <h2 className="text-xl font-semibold text-slate-800">

                            Address Information

                        </h2>

                        <p className="text-sm text-slate-500">

                            Branch location and geographical details.

                        </p>

                    </div>

                </div>

                <div className="space-y-6 p-8">
                    <div>

                        <label className="mb-2 block text-sm font-semibold text-slate-700">

                            Complete Address

                        </label>

                        <textarea
                            rows={4}
                            name="address"
                            value={form.address}
                            onChange={handleChange}
                            placeholder="Enter Complete Branch Address..."
                            className="w-full rounded-xl border border-slate-300 px-4 py-3 transition focus:border-[#0D3B8E] focus:ring-4 focus:ring-blue-100"
                        />

                    </div>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"><div>

                        <label className="mb-2 block text-sm font-semibold">

                            City

                        </label>

                        <input
                            name="city"
                            value={form.city}
                            onChange={handleChange}
                            placeholder="City"
                            className="h-12 w-full rounded-xl border border-slate-300 px-4 focus:border-[#0D3B8E] focus:ring-4 focus:ring-blue-100"
                        />

                    </div>
                        <div>

                            <label className="mb-2 block text-sm font-semibold">

                                State

                            </label>

                            <input
                                name="state"
                                value={form.state}
                                onChange={handleChange}
                                placeholder="State"
                                className="h-12 w-full rounded-xl border border-slate-300 px-4 focus:border-[#0D3B8E] focus:ring-4 focus:ring-blue-100"
                            />

                        </div>
                        <div>

                            <label className="mb-2 block text-sm font-semibold">

                                Country

                            </label>

                            <input
                                name="country"
                                value={form.country}
                                onChange={handleChange}
                                className="h-12 w-full rounded-xl border border-slate-300 px-4 focus:border-[#0D3B8E] focus:ring-4 focus:ring-blue-100"
                            />

                        </div>
                        <div>

                            <label className="mb-2 block text-sm font-semibold">

                                Pincode

                            </label>

                            <input
                                name="pincode"
                                value={form.pincode}
                                onChange={handleChange}
                                placeholder="462011"
                                className="h-12 w-full rounded-xl border border-slate-300 px-4 focus:border-[#0D3B8E] focus:ring-4 focus:ring-blue-100"
                            />

                        </div>
                    </div>

                </div>

            </div>
            <div
                className="
sticky
bottom-0
z-20
rounded-3xl
border
border-slate-200
bg-white/95
backdrop-blur
shadow-xl
"
            >

                <div className="flex flex-col gap-4 px-8 py-5 lg:flex-row lg:items-center lg:justify-between">

                    <div>

                        <h3 className="font-semibold text-slate-800">

                            Ready to Save?

                        </h3>

                        <p className="text-sm text-slate-500">

                            Please verify all information before saving this branch.

                        </p>

                    </div>

                    <div className="flex items-center gap-4">

                        <button
                            type="button"
                            onClick={() => history.back()}
                            className="
inline-flex
items-center
gap-2
rounded-xl
border
border-slate-300
bg-white
px-6
py-3
font-medium
transition
hover:bg-slate-100
"
                        >

                            <XCircle size={18} />

                            Cancel

                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="
inline-flex
items-center
gap-2
rounded-xl
bg-[#0D3B8E]
px-8
py-3
font-semibold
text-white
shadow-lg
transition
hover:bg-[#082F74]
disabled:opacity-50
"
                        >

                            <Save size={18} />

                            {

                                loading

                                    ?

                                    "Saving..."

                                    :

                                    "Save Branch"

                            }

                        </button>

                    </div>

                </div>

            </div>
        </form>

    );

}
