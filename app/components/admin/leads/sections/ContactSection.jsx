"use client";

export default function ContactSection({
    form,
    errors,
    onChange,
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-slate-800">
                Contact Information
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        First Name <span className="text-red-500">*</span>
                    </label>

                    <input
                        type="text"
                        name="contactPerson"
                        value={form.contactPerson}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                    {errors.contactPerson && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.contactPerson}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Last Name
                    </label>

                    <input
                        type="text"
                        name="lastName"
                        value={form.lastName}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Designation
                    </label>

                    <input
                        type="text"
                        name="designation"
                        value={form.designation}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Email
                    </label>

                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                    {errors.email && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.email}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        Phone <span className="text-red-500">*</span>
                    </label>

                    <input
                        type="text"
                        name="phone"
                        value={form.phone}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                    {errors.phone && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.phone}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium">
                        WhatsApp
                    </label>

                    <input
                        type="text"
                        name="whatsapp"
                        value={form.whatsapp}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />
                </div>

            </div>
        </div>
    );
}