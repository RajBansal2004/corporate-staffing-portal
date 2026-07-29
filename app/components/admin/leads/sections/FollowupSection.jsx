"use client";

export default function FollowupSection({
    form,
    onChange,
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="mb-6 text-xl font-bold text-slate-800">
                Follow-up Information
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">

                {/* Next Follow-up */}

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Next Follow-up Date
                    </label>

                    <input
                        type="date"
                        name="nextFollowupDate"
                        value={form.nextFollowupDate}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                </div>

                {/* Reminder */}

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Reminder Time
                    </label>

                    <input
                        type="time"
                        name="reminderTime"
                        value={form.reminderTime}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                </div>

                {/* Preferred Contact */}

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Preferred Contact
                    </label>

                    <select
                        name="preferredContact"
                        value={form.preferredContact}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    >
                        <option>Phone</option>
                        <option>WhatsApp</option>
                        <option>Email</option>
                        <option>Meeting</option>
                    </select>

                </div>

                {/* Preferred Time */}

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Preferred Time
                    </label>

                    <input
                        type="text"
                        name="preferredTime"
                        value={form.preferredTime}
                        onChange={onChange}
                        placeholder="Morning / Afternoon"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                </div>

            </div>

        </div>
    );
}