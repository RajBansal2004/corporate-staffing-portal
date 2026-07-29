"use client";

export default function CompanySection({
    form,
    errors,
    onChange,
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-slate-800">
                Company Information
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Company Name <span className="text-red-500">*</span>
                    </label>

                    <input
                        type="text"
                        name="companyName"
                        value={form.companyName}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-blue-600 outline-none"
                    />

                    {errors.companyName && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.companyName}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Industry
                    </label>

                    <input
                        type="text"
                        name="industry"
                        value={form.industry}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Website
                    </label>

                    <input
                        type="text"
                        name="website"
                        value={form.website}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        GST Number
                    </label>

                    <input
                        type="text"
                        name="gstNumber"
                        value={form.gstNumber}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Company Size
                    </label>

                    <input
                        type="number"
                        name="companySize"
                        value={form.companySize}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Annual Revenue
                    </label>

                    <input
                        type="number"
                        name="annualRevenue"
                        value={form.annualRevenue}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                </div>

            </div>
        </div>
    );
}