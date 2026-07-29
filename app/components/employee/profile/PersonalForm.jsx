"use client";

export default function PersonalForm({
    formData,
    handleChange
}) {

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-200 px-6 py-5">

                <h2 className="text-xl font-bold text-slate-800">

                    Personal Information

                </h2>

            </div>

            <div className="grid gap-6 p-6 md:grid-cols-2">

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Full Name
                    </label>

                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Email
                    </label>

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Mobile Number
                    </label>

                    <input
                        type="text"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Status
                    </label>

                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"
                    >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                </div>

            </div>

        </div>

    );

}