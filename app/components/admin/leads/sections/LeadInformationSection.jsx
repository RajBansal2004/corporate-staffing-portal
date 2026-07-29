"use client";

export default function LeadInformationSection({
    form,
    errors,
    onChange,
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="mb-6 text-xl font-bold text-slate-800">
                Lead Information
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

                {/* Service */}

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Service <span className="text-red-500">*</span>
                    </label>

                    <select
                        name="service"
                        value={form.service}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    >
                        <option value="">Select Service</option>
                        <option value="Recruitment">Recruitment</option>
                        <option value="Contract Staffing">Contract Staffing</option>
                        <option value="Payroll Management">Payroll Management</option>
                        <option value="Facility Management">Facility Management</option>
                        <option value="Security Services">Security Services</option>
                        <option value="Housekeeping">Housekeeping</option>
                        <option value="Property Management">Property Management</option>
                        <option value="Parking Management">Parking Management</option>
                        <option value="Front Office Management">Front Office Management</option>
                        <option value="Back Office Management">Back Office Management</option>
                        <option value="Cafeteria Management">Cafeteria Management</option>
                        <option value="HR Consulting">HR Consulting</option>
                        <option value="Training">Training</option>
                        <option value="Skill Development">Skill Development</option>
                        <option value="Compliance">Compliance</option>
                        <option value="Outsourcing">Outsourcing</option>
                        <option value="Other">Other</option>
                    </select>

                    {errors.service && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.service}
                        </p>
                    )}

                </div>

                {/* Lead Source */}

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Lead Source
                    </label>

                    <select
                        name="source"
                        value={form.source}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    >
                        <option value="">Select Source</option>
                        <option value="Website">Website</option>
                        <option value="Google">Google</option>
                        <option value="Facebook">Facebook</option>
                        <option value="Instagram">Instagram</option>
                        <option value="LinkedIn">LinkedIn</option>
                        <option value="Reference">Reference</option>
                        <option value="WhatsApp">WhatsApp</option>
                        <option value="Campaign">Campaign</option>
                        <option value="Direct">Direct</option>
                        <option value="Manual">Manual</option>
                        <option value="Other">Other</option>
                    </select>

                </div>

                {/* Status */}

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Status
                    </label>

                    <select
                        name="status"
                        value={form.status}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    >
                        <option>New</option>
                        <option>Assigned</option>
                        <option>Qualified</option>
                        <option>Proposal</option>
                        <option>Won</option>
                        <option>Lost</option>
                    </select>

                </div>

                {/* Priority */}

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Priority
                    </label>

                    <select
                        name="priority"
                        value={form.priority}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    >
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                        <option>Urgent</option>
                    </select>

                </div>

                {/* Campaign */}

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Campaign
                    </label>

                    <input
                        type="text"
                        name="campaign"
                        value={form.campaign}
                        onChange={onChange}
                        placeholder="Campaign Name"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                </div>

                {/* Close Date */}

                <div>

                    <label className="mb-2 block text-sm font-medium">
                        Expected Close Date
                    </label>

                    <input
                        type="date"
                        name="expectedCloseDate"
                        value={form.expectedCloseDate}
                        onChange={onChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3"
                    />

                </div>

            </div>

        </div>
    );
}