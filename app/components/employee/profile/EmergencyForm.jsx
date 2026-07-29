"use client";

export default function EmergencyForm({
    formData,
    handleChange
}) {

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-200 px-6 py-5">

                <h2 className="text-xl font-bold">

                    Emergency Contact

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Contact details in case of emergency.

                </p>

            </div>

            <div className="grid gap-6 p-6 md:grid-cols-2">

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        Emergency Contact

                    </label>

                    <input
                        type="text"
                        name="emergencyContact"
                        value={formData.emergencyContact || ""}
                        onChange={handleChange}
                        placeholder="Emergency Contact Number"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        Relation

                    </label>

                    <input
                        type="text"
                        name="emergencyRelation"
                        value={formData.emergencyRelation || ""}
                        onChange={handleChange}
                        placeholder="Father / Mother / Wife"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
                    />

                </div>

                <div className="md:col-span-2">

                    <label className="mb-2 block text-sm font-medium">

                        Current Address

                    </label>

                    <textarea
                        rows={4}
                        name="currentAddress"
                        value={formData.currentAddress || ""}
                        onChange={handleChange}
                        placeholder="Enter Current Address"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
                    />

                </div>

            </div>

        </div>

    );

}