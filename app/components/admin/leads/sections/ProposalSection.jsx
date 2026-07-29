"use client";

export default function ProposalSection({
    form,
    onChange,
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="mb-6 text-xl font-bold text-slate-800">
                Proposal & Budget
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                {/* Budget */}

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Budget
                    </label>

                    <input
                        type="number"
                        name="budget"
                        value={form.budget}
                        onChange={onChange}
                        placeholder="0"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                </div>

                {/* Expected Revenue */}

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Expected Revenue
                    </label>

                    <input
                        type="number"
                        name="expectedRevenue"
                        value={form.expectedRevenue}
                        onChange={onChange}
                        placeholder="0"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                </div>

                {/* Probability */}

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Probability (%)
                    </label>

                    <input
                        type="number"
                        name="probability"
                        value={form.probability}
                        onChange={onChange}
                        placeholder="0-100"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                </div>

                {/* Timeline */}

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Timeline
                    </label>

                    <input
                        type="text"
                        name="timeline"
                        value={form.timeline}
                        onChange={onChange}
                        placeholder="Example: 30 Days"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                </div>

                {/* Requirement */}

                <div className="lg:col-span-2">

                    <label className="mb-2 block text-sm font-medium">
                        Client Requirement
                    </label>

                    <textarea
                        rows={4}
                        name="requirement"
                        value={form.requirement}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                </div>

            </div>

        </div>
    );
}