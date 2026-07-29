"use client";

export default function BankForm({
    formData,
    handleChange
}) {

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-200 px-6 py-5">

                <h2 className="text-xl font-bold text-slate-800">

                    Bank Information

                </h2>

                <p className="mt-1 text-sm text-slate-500">

                    Salary account details.

                </p>

            </div>

            <div className="grid gap-6 p-6 md:grid-cols-2">

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        Bank Name

                    </label>

                    <input
                        type="text"
                        name="bankName"
                        value={formData.bankName || ""}
                        onChange={handleChange}
                        placeholder="Enter Bank Name"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        Account Holder

                    </label>

                    <input
                        type="text"
                        name="accountHolder"
                        value={formData.accountHolder || ""}
                        onChange={handleChange}
                        placeholder="Account Holder Name"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        Account Number

                    </label>

                    <input
                        type="text"
                        name="accountNumber"
                        value={formData.accountNumber || ""}
                        onChange={handleChange}
                        placeholder="XXXXXXXXXXXX"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        IFSC Code

                    </label>

                    <input
                        type="text"
                        name="ifsc"
                        value={formData.ifsc || ""}
                        onChange={handleChange}
                        placeholder="SBIN0001234"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 uppercase outline-none transition focus:border-blue-600"
                    />

                </div>

            </div>

        </div>

    );

}