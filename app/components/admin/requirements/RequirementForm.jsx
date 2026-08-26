"use client";

import { useEffect, useState } from "react";

import { getClients } from "../../../services/client.service";
import { getEmployees } from "../../../services/employee.service";

const initialState = {

    client: "",

    branch: "",

    department: "",

    jobTitle: "",

    category: "Permanent",

    service: "Recruitment",

    vacancies: 1,

    filledVacancies: 0,

    gender: "Any",

    minAge: 18,

    maxAge: 60,

    qualification: "",

    experience: "",

    salaryMin: "",

    salaryMax: "",

    dutyHours: "8 Hours",

    shift: "Day",

    weeklyOff: "Sunday",

    jobLocation: "",

    joiningDate: "",

    priority: "Medium",

    status: "Open",

    assignedRecruiter: "",

    description: "",

    skills: "",

};

export default function RequirementForm({

    defaultValues,

    onSubmit,

    loading,

}) {

    const [form, setForm] = useState(initialState);

    const [clients, setClients] = useState([]);

    const [employees, setEmployees] = useState([]);

    const [loadingClients, setLoadingClients] = useState(false);

    const [loadingEmployees, setLoadingEmployees] = useState(false);

    useEffect(() => {

        loadClients();

        loadEmployees();

    }, []);

    useEffect(() => {

        if (!defaultValues) {

            setForm(initialState);

            return;

        }

        setForm({

            ...initialState,

            ...defaultValues,

            client:

                defaultValues.client?._id ||

                defaultValues.client ||

                "",

            assignedRecruiter:

                defaultValues.assignedRecruiter?._id ||

                defaultValues.assignedRecruiter ||

                "",

            joiningDate:

                defaultValues.joiningDate

                    ?.slice(0, 10) || "",

            skills: Array.isArray(defaultValues.skills)

                ? defaultValues.skills.join(", ")

                : "",

        });

    }, [defaultValues]);

    async function loadClients() {

        try {

            setLoadingClients(true);

            const res = await getClients(

                1,

                500

            );

            setClients(res.data || []);

        } finally {

            setLoadingClients(false);

        }

    }

    async function loadEmployees() {

        try {

            setLoadingEmployees(true);

            const res = await getEmployees(

                1,

                500

            );

            setEmployees(res.data || []);

        } finally {

            setLoadingEmployees(false);

        }

    }

    function handleChange(e) {

        const {

            name,

            value,

        } = e.target;

        setForm(prev => ({

            ...prev,

            [name]: value,

        }));

    }

    function handleSubmit(e) {

        e.preventDefault();

        onSubmit({

            ...form,

            vacancies: Number(form.vacancies),

            filledVacancies: Number(form.filledVacancies),

            salaryMin: Number(form.salaryMin),

            salaryMax: Number(form.salaryMax),

            minAge: Number(form.minAge),

            maxAge: Number(form.maxAge),

            skills: form.skills

                .split(",")

                .map(item => item.trim())

                .filter(Boolean),

        });

    }

    return (

        <form

            onSubmit={handleSubmit}

            className="space-y-8 p-6 bg-white rounded-lg"

        >

            {/* =======================================================
Basic Information
======================================================= */}

            <div>

                <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">

                    Basic Information

                </h3>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                    {/* Client */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Client *

                        </label>

                        <select

                            required

                            name="client"

                            value={form.client}

                            onChange={handleChange}

                            disabled={loadingClients}

                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        >

                            <option value="">

                                Select Client

                            </option>

                            {

                                clients.map(client => (

                                    <option

                                        key={client._id}

                                        value={client._id}

                                    >

                                        {client.companyName}

                                    </option>

                                ))

                            }

                        </select>

                    </div>

                    {/* Branch */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Branch

                        </label>

                        <input

                            name="branch"

                            value={form.branch}

                            onChange={handleChange}

                            placeholder="Branch"

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Department */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Department

                        </label>

                        <input

                            name="department"

                            value={form.department}

                            onChange={handleChange}

                            placeholder="Department"

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Job Title */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Job Title *

                        </label>

                        <input

                            required

                            name="jobTitle"

                            value={form.jobTitle}

                            onChange={handleChange}

                            placeholder="Job Title"

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Category */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Category

                        </label>

                        <select

                            name="category"

                            value={form.category}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"

                        >

                            <option>Permanent</option>

                            <option>Contract</option>

                            <option>Temporary</option>

                            <option>Outsource</option>

                            <option>Consultant</option>

                            <option>Intern</option>

                        </select>

                    </div>

                    {/* Service */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Service *

                        </label>

                        <select

                            required

                            name="service"

                            value={form.service}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"

                        >

                            <option>Recruitment</option>

                            <option>Contract Staffing</option>

                            <option>Payroll</option>

                            <option>Security</option>

                            <option>Housekeeping</option>

                            <option>Facility Management</option>

                            <option>HR Outsourcing</option>

                            <option>Training</option>

                            <option>Compliance</option>

                            <option>Other</option>

                        </select>

                    </div>

                </div>

            </div>

            {/* =======================================================
Vacancy Information
======================================================= */}

            <div>

                <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">

                    Vacancy Information

                </h3>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">

                    {/* Vacancies */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Vacancies

                        </label>

                        <input

                            type="number"

                            min="1"

                            name="vacancies"

                            value={form.vacancies}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 px-4 py-3"

                        />

                    </div>

                    {/* Filled */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Filled

                        </label>

                        <input

                            type="number"

                            min="0"

                            name="filledVacancies"

                            value={form.filledVacancies}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 px-4 py-3"

                        />

                    </div>

                    {/* Salary Min */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Salary From

                        </label>

                        <input

                            type="number"

                            name="salaryMin"

                            value={form.salaryMin}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 px-4 py-3"

                        />

                    </div>

                    {/* Salary Max */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Salary To

                        </label>

                        <input

                            type="number"

                            name="salaryMax"

                            value={form.salaryMax}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 px-4 py-3"

                        />

                    </div>

                </div>

            </div>

            {/* =======================================================
Recruiter
======================================================= */}

            <div>

                <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">

                    Recruiter Assignment

                </h3>

                <div className="grid gap-5 md:grid-cols-2">

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Recruiter

                        </label>

                        <select

                            name="assignedRecruiter"

                            value={form.assignedRecruiter}

                            onChange={handleChange}

                            disabled={loadingEmployees}

                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"

                        >

                            <option value="">

                                Select Recruiter

                            </option>

                            {

                                employees.map(emp => (

                                    <option

                                        key={emp.user?._id || emp._id}

                                        value={emp.user?._id}

                                    >

                                        {emp.user?.name} ({emp.employeeCode})

                                    </option>

                                ))

                            }

                        </select>

                    </div>

                </div>

            </div>
            {/* =======================================================
Candidate Requirement
======================================================= */}

            <div>

                <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">

                    Candidate Requirement

                </h3>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">

                    {/* Qualification */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Qualification

                        </label>

                        <input

                            name="qualification"

                            value={form.qualification}

                            onChange={handleChange}

                            placeholder="Graduation"

                            className="w-full rounded-xl border border-slate-300 px-4 py-3"

                        />

                    </div>

                    {/* Experience */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Experience

                        </label>

                        <input

                            name="experience"

                            value={form.experience}

                            onChange={handleChange}

                            placeholder="2 Years"

                            className="w-full rounded-xl border border-slate-300 px-4 py-3"

                        />

                    </div>

                    {/* Gender */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Gender

                        </label>

                        <select

                            name="gender"

                            value={form.gender}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"

                        >

                            <option>Any</option>

                            <option>Male</option>

                            <option>Female</option>

                        </select>

                    </div>

                    {/* Shift */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Shift

                        </label>

                        <select

                            name="shift"

                            value={form.shift}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"

                        >

                            <option>Day</option>

                            <option>Night</option>

                            <option>Rotational</option>

                            <option>Flexible</option>

                        </select>

                    </div>

                    {/* Min Age */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Minimum Age

                        </label>

                        <input

                            type="number"

                            name="minAge"

                            value={form.minAge}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 px-4 py-3"

                        />

                    </div>

                    {/* Max Age */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Maximum Age

                        </label>

                        <input

                            type="number"

                            name="maxAge"

                            value={form.maxAge}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 px-4 py-3"

                        />

                    </div>

                    {/* Duty Hours */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Duty Hours

                        </label>

                        <input

                            name="dutyHours"

                            value={form.dutyHours}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 px-4 py-3"

                        />

                    </div>

                    {/* Weekly Off */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Weekly Off

                        </label>

                        <input

                            name="weeklyOff"

                            value={form.weeklyOff}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 px-4 py-3"

                        />

                    </div>

                </div>

            </div>

            {/* =======================================================
Job Information
======================================================= */}

            <div>

                <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">

                    Job Information

                </h3>

                <div className="grid gap-5 md:grid-cols-2">

                    {/* Job Location */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Job Location *

                        </label>

                        <input

                            required

                            name="jobLocation"

                            value={form.jobLocation}

                            onChange={handleChange}

                            placeholder="Noida, Delhi"

                            className="w-full rounded-xl border border-slate-300 px-4 py-3"

                        />

                    </div>

                    {/* Joining Date */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Joining Date

                        </label>

                        <input

                            type="date"

                            name="joiningDate"

                            value={form.joiningDate}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 px-4 py-3"

                        />

                    </div>

                    {/* Priority */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Priority

                        </label>

                        <select

                            name="priority"

                            value={form.priority}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"

                        >

                            <option>Low</option>

                            <option>Medium</option>

                            <option>High</option>

                            <option>Urgent</option>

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

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3"

                        >

                            <option>Open</option>

                            <option>In Progress</option>

                            <option>On Hold</option>

                            <option>Closed</option>

                            <option>Cancelled</option>

                        </select>

                    </div>

                </div>

            </div>

            {/* =======================================================
Skills & Description
======================================================= */}

            <div>

                <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">

                    Skills & Description

                </h3>

                <div className="space-y-5">

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Skills

                        </label>

                        <input

                            name="skills"

                            value={form.skills}

                            onChange={handleChange}

                            placeholder="Excel, Tally, GST, Communication"

                            className="w-full rounded-xl border border-slate-300 px-4 py-3"

                        />

                        <p className="mt-1 text-xs text-slate-500">

                            Separate skills using commas (,)

                        </p>

                    </div>

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Job Description

                        </label>

                        <textarea

                            rows={6}

                            name="description"

                            value={form.description}

                            onChange={handleChange}

                            placeholder="Write requirement details..."

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 resize-none"

                        />

                    </div>

                </div>

            </div>

            {/* =======================================================
Footer
======================================================= */}

            <div className="flex justify-end gap-3 border-t pt-6">

                <button

                    type="button"

                    onClick={() => setForm(initialState)}

                    className="rounded-xl border border-slate-300 px-6 py-3 font-medium hover:bg-slate-100"

                >

                    Reset

                </button>

                <button

                    type="submit"

                    disabled={loading}

                    className="rounded-xl bg-[#0D3B8E] px-8 py-3 font-semibold text-white hover:bg-[#082F74] disabled:opacity-60"

                >

                    {

                        loading

                            ? "Saving..."

                            : defaultValues

                                ? "Update Requirement"

                                : "Create Requirement"

                    }

                </button>

            </div>
        </form>

    );

}