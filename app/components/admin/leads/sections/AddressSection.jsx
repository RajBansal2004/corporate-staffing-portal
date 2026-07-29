"use client";

export default function AddressSection({
    form,
    onChange,
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-slate-800">
                Address
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                <div className="lg:col-span-3">
                    <label className="mb-2 block text-sm font-medium">
                        Address
                    </label>

                    <textarea
                        rows={3}
                        name="address"
                        value={form.address}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        City
                    </label>

                    <input
                        type="text"
                        name="city"
                        value={form.city}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        State
                    </label>

                    <input
                        type="text"
                        name="state"
                        value={form.state}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Country
                    </label>

                    <input
                        type="text"
                        name="country"
                        value={form.country}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Pincode
                    </label>

                    <input
                        type="text"
                        name="pincode"
                        value={form.pincode}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                </div>

            </div>
        </div>
    );
}