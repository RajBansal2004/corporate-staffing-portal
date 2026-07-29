"use client";

export default function EmploymentForm({
    formData,
    handleChange
}) {

    return (

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-200 px-6 py-5">

                <h2 className="text-xl font-bold">

                    Employment Information

                </h2>

            </div>

            <div className="grid gap-6 p-6 md:grid-cols-2">

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        Employee Code

                    </label>

                    <input

                        type="text"

                        name="employeeCode"

                        value={formData.employeeCode}

                        onChange={handleChange}

                        className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"

                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        Department

                    </label>

                    <input

                        type="text"

                        name="department"

                        value={formData.department}

                        onChange={handleChange}

                        className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"

                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        Designation

                    </label>

                    <input

                        type="text"

                        name="designation"

                        value={formData.designation}

                        onChange={handleChange}

                        className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"

                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        Reporting Manager

                    </label>

                    <input

                        type="text"

                        name="reportingManager"

                        value={formData.reportingManager}

                        onChange={handleChange}

                        className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"

                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        Joining Date

                    </label>

                    <input

                        type="date"

                        name="joiningDate"

                        value={formData.joiningDate}

                        onChange={handleChange}

                        className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"

                    />

                </div>

                <div>

                    <label className="mb-2 block text-sm font-medium">

                        Basic Salary

                    </label>

                    <input

                        type="number"

                        name="basicSalary"

                        value={formData.basicSalary}

                        onChange={handleChange}

                        className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"

                    />

                </div>

                <div className="md:col-span-2">

                    <label className="mb-2 block text-sm font-medium">

                        Gross Salary

                    </label>

                    <input

                        type="number"

                        name="grossSalary"

                        value={formData.grossSalary}

                        onChange={handleChange}

                        className="w-full rounded-xl border px-4 py-3 outline-none focus:border-blue-600"

                    />

                </div>

            </div>

        </div>

    );

}