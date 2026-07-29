"use client";

export default function NotesSection({
    form,
    onChange,
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="mb-6 text-xl font-bold text-slate-800">
                Notes & Remarks
            </h2>

            <div className="grid grid-cols-1 gap-6">

                {/* Description */}

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Description
                    </label>

                    <textarea
                        rows={5}
                        name="description"
                        value={form.description}
                        onChange={onChange}
                        placeholder="Lead description..."
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                </div>

                {/* Internal Remarks */}

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Internal Remarks
                    </label>

                    <textarea
                        rows={4}
                        name="remarks"
                        value={form.remarks}
                        onChange={onChange}
                        placeholder="Internal notes..."
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                </div>

                {/* Customer Requirement */}

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Customer Requirement
                    </label>

                    <textarea
                        rows={4}
                        name="customerRequirement"
                        value={form.customerRequirement}
                        onChange={onChange}
                        placeholder="Client requirements..."
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                </div>

            </div>

        </div>
    );
}