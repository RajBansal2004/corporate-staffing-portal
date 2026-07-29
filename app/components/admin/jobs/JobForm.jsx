"use client";

import { useEffect, useState } from "react";
import {
    Briefcase,
    Building2,
    MapPin,
    CalendarDays,
    Users,
    BadgeCheck,
    GraduationCap,
    Sparkles,
    Gift,
    ClipboardList,
    FileText,
    CircleDot
} from "lucide-react";
import {
    Save,
    RotateCcw,
    ArrowLeft,
} from "lucide-react";

import { useRouter } from "next/navigation";
const initialState = {

    title: "",

    department: "",

    location: "",
    requirement: "",

    employmentType: "Full Time",

    experience: {

        min: 0,

        max: 0,

    },

    salary: {

        min: 0,

        max: 0,

    },

    vacancy: 1,

    qualification: "",

    skills: [],

    responsibilities: "",

    benefits: "",

    lastDate: "",

    status: "Open",

    description: "",

};

export default function JobForm({

    defaultValues,

    onSubmit,

    loading,
    requirements = []

}) {

    const [form, setForm] = useState(initialState);
    const router = useRouter();
    const [skillInput, setSkillInput] = useState("");
    useEffect(() => {

        if (!defaultValues) {

            setForm(initialState);

            return;

        }

        setForm({

            ...initialState,

            ...defaultValues,

            skills: defaultValues.skills || [],

            responsibilities: Array.isArray(defaultValues.responsibilities)

                ? defaultValues.responsibilities.join(", ")

                : "",

            benefits: Array.isArray(defaultValues.benefits)

                ? defaultValues.benefits.join(", ")

                : "",

            lastDate:

                defaultValues.lastDate?.slice(0, 10) ||

                "",

        });

    }, [defaultValues]);

    function handleChange(e) {

        const {

            name,

            value,

        } = e.target;

        if (name.includes(".")) {

            const [

                parent,

                child,

            ] = name.split(".");

            setForm(prev => ({

                ...prev,

                [parent]: {

                    ...prev[parent],

                    [child]: value,

                },

            }));

            return;

        }

        setForm(prev => ({

            ...prev,

            [name]: value,

        }));

    }

    function submit(e) {

        e.preventDefault();

        onSubmit({

            ...form,

            experience: {

                min: Number(form.experience.min),

                max: Number(form.experience.max),

            },

            salary: {

                min: Number(form.salary.min),

                max: Number(form.salary.max),

            },

            vacancy: Number(form.vacancy),

            skills: form.skills,

            responsibilities:

                form.responsibilities

                    .split(",")

                    .map(item => item.trim())

                    .filter(Boolean),

            benefits:

                form.benefits

                    .split(",")

                    .map(item => item.trim())

                    .filter(Boolean),

        });

    }
    function addSkill() {

        const value = skillInput.trim();

        if (!value) return;

        if (form.skills.includes(value)) {

            setSkillInput("");

            return;

        }

        setForm(prev => ({

            ...prev,

            skills: [...prev.skills, value],

        }));

        setSkillInput("");

    }

    function removeSkill(skill) {

        setForm(prev => ({

            ...prev,

            skills: prev.skills.filter(item => item !== skill),

        }));

    }
    function handleSkillKeyDown(e) {

        if (e.key !== "Enter") return;

        e.preventDefault();

        addSkill();

    }
    return (

        <form

            onSubmit={submit}

            className="space-y-8 p-6"

        >

            <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#0D3B8E] via-[#1457D8] to-[#3478F6] shadow-xl">

                <div className="flex flex-col gap-8 p-8 lg:flex-row lg:items-center lg:justify-between">

                    <div>

                        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">

                            <Briefcase
                                size={34}
                                className="text-white"
                            />

                        </div>

                        <h1 className="mt-5 text-4xl font-bold text-white">

                            {

                                defaultValues

                                    ?

                                    "Update Job"

                                    :

                                    "Create New Job"

                            }

                        </h1>

                        <p className="mt-2 max-w-xl text-blue-100">

                            Create professional job openings for recruitment,
                            staffing and manpower hiring.

                        </p>

                    </div>

                    <div className="grid grid-cols-2 gap-5">

                        <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">

                            <div className="text-sm text-blue-100">

                                Status

                            </div>

                            <div className="mt-2 text-2xl font-bold text-white">

                                {form.status}

                            </div>

                        </div>

                        <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">

                            <div className="text-sm text-blue-100">

                                Vacancy

                            </div>

                            <div className="mt-2 text-2xl font-bold text-white">

                                {form.vacancy}

                            </div>

                        </div>

                    </div>

                </div>

            </div>
            {/* ==========================================================
Basic Information
========================================================== */}

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                {/* Header */}

                <div className="border-b bg-slate-50 px-6 py-5">

                    <div className="flex items-center gap-3">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">

                            <Briefcase
                                size={22}
                                className="text-[#0D3B8E]"
                            />

                        </div>

                        <div>

                            <h2 className="text-xl font-bold text-slate-800">

                                Basic Information

                            </h2>

                            <p className="text-sm text-slate-500">

                                Enter the basic details of the job opening.

                            </p>

                        </div>

                    </div>

                </div>

                {/* Body */}

                <div className="grid gap-6 p-8 md:grid-cols-2 xl:grid-cols-3">

                    {/* Job Title */}

                    <div>

                        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">

                            <Briefcase size={16} />

                            Job Title

                        </label>

                        <input

                            type="text"

                            name="title"

                            value={form.title}

                            onChange={handleChange}

                            placeholder="Senior Laravel Developer"

                            className="
                h-12
                w-full
                rounded-xl
                border
                border-slate-300
                bg-slate-50
                px-4
                transition
                focus:border-[#0D3B8E]
                focus:bg-white
                focus:ring-4
                focus:ring-blue-100
                "

                        />

                    </div>

                    {/* Department */}

                    <div>

                        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">

                            <Building2 size={16} />

                            Department

                        </label>

                        <select

                            name="department"

                            value={form.department}

                            onChange={handleChange}

                            className="
                h-12
                w-full
                rounded-xl
                border
                border-slate-300
                bg-slate-50
                px-4
                transition
                focus:border-[#0D3B8E]
                focus:bg-white
                focus:ring-4
                focus:ring-blue-100
                "

                        >

                            <option value="">

                                Select Department

                            </option>

                            <option>IT</option>

                            <option>HR</option>

                            <option>Finance</option>

                            <option>Marketing</option>

                            <option>Sales</option>

                            <option>Operations</option>

                            <option>Administration</option>

                            <option>Customer Support</option>

                            <option>Security</option>

                            <option>Facility Management</option>

                        </select>

                    </div>
                    <div>

                        <label className="mb-2 block text-sm font-semibold">

                            Requirement

                        </label>

                        <select

                            name="requirement"

                            value={form.requirement}

                            onChange={handleChange}

                            className="h-12 w-full rounded-xl border border-slate-300 bg-slate-50 px-4"

                        >

                            <option value="">Select Requirement</option>

                            {requirements.map((item) => (

                                <option
                                    key={item._id}
                                    value={item._id}
                                >
                                    {item.jobTitle}
                                </option>

                            ))}

                        </select>

                    </div>
                    {/* Location */}

                    <div>

                        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">

                            <MapPin size={16} />

                            Location

                        </label>

                        <input

                            type="text"

                            name="location"

                            value={form.location}

                            onChange={handleChange}

                            placeholder="Bhopal"

                            className="
                h-12
                w-full
                rounded-xl
                border
                border-slate-300
                bg-slate-50
                px-4
                transition
                focus:border-[#0D3B8E]
                focus:bg-white
                focus:ring-4
                focus:ring-blue-100
                "

                        />

                    </div>

                    {/* Employment Type */}

                    <div>

                        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">

                            <Users size={16} />

                            Employment Type

                        </label>

                        <select

                            name="employmentType"

                            value={form.employmentType}

                            onChange={handleChange}

                            className="
                h-12
                w-full
                rounded-xl
                border
                border-slate-300
                bg-slate-50
                px-4
                transition
                focus:border-[#0D3B8E]
                focus:bg-white
                focus:ring-4
                focus:ring-blue-100
                "

                        >

                            <option>

                                Full Time

                            </option>

                            <option>

                                Part Time

                            </option>

                            <option>

                                Contract

                            </option>

                            <option>

                                Internship

                            </option>

                        </select>

                    </div>

                    {/* Vacancy */}

                    <div>

                        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">

                            <Users size={16} />

                            Vacancy

                        </label>

                        <input

                            type="number"

                            min="1"

                            name="vacancy"

                            value={form.vacancy}

                            onChange={handleChange}

                            className="
                h-12
                w-full
                rounded-xl
                border
                border-slate-300
                bg-slate-50
                px-4
                transition
                focus:border-[#0D3B8E]
                focus:bg-white
                focus:ring-4
                focus:ring-blue-100
                "

                        />

                    </div>

                    {/* Status */}

                    <div>

                        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">

                            <CircleDot size={16} />

                            Status

                        </label>

                        <select

                            name="status"

                            value={form.status}

                            onChange={handleChange}

                            className="
                h-12
                w-full
                rounded-xl
                border
                border-slate-300
                bg-slate-50
                px-4
                transition
                focus:border-[#0D3B8E]
                focus:bg-white
                focus:ring-4
                focus:ring-blue-100
                "

                        >

                            <option>

                                Open

                            </option>

                            <option>

                                Closed

                            </option>

                            <option>

                                Draft

                            </option>

                        </select>

                    </div>

                </div>

            </div>

            {/* ==========================================================
Experience & Salary
========================================================== */}

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                <div className="border-b bg-slate-50 px-6 py-5">

                    <div className="flex items-center gap-3">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100">

                            <BadgeCheck
                                size={22}
                                className="text-green-700"
                            />

                        </div>

                        <div>

                            <h2 className="text-xl font-bold text-slate-800">

                                Experience & Salary

                            </h2>

                            <p className="text-sm text-slate-500">

                                Define candidate experience and salary range.

                            </p>

                        </div>

                    </div>

                </div>

                <div className="grid gap-6 p-6 lg:grid-cols-2">

                    {/* Experience */}

                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

                        <h3 className="mb-5 font-semibold text-slate-700">

                            Experience

                        </h3>

                        <div className="grid grid-cols-2 gap-4">

                            <div>

                                <label className="mb-2 block text-sm font-medium">

                                    Minimum

                                </label>

                                <input

                                    type="number"

                                    min="0"

                                    name="experience.min"

                                    value={form.experience.min}

                                    onChange={handleChange}

                                    className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-slate-300
                        bg-white
                        px-4
                        transition
                        focus:border-[#0D3B8E]
                        focus:ring-4
                        focus:ring-blue-100
                        "

                                />

                            </div>

                            <div>

                                <label className="mb-2 block text-sm font-medium">

                                    Maximum

                                </label>

                                <input

                                    type="number"

                                    min="0"

                                    name="experience.max"

                                    value={form.experience.max}

                                    onChange={handleChange}

                                    className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-slate-300
                        bg-white
                        px-4
                        transition
                        focus:border-[#0D3B8E]
                        focus:ring-4
                        focus:ring-blue-100
                        "

                                />

                            </div>

                        </div>

                    </div>

                    {/* Salary */}

                    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">

                        <h3 className="mb-5 font-semibold text-slate-700">

                            Salary Range (₹)

                        </h3>

                        <div className="grid grid-cols-2 gap-4">

                            <div>

                                <label className="mb-2 block text-sm font-medium">

                                    Minimum Salary

                                </label>

                                <input

                                    type="number"

                                    min="0"

                                    name="salary.min"

                                    value={form.salary.min}

                                    onChange={handleChange}

                                    className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-slate-300
                        bg-white
                        px-4
                        transition
                        focus:border-[#0D3B8E]
                        focus:ring-4
                        focus:ring-blue-100
                        "

                                />

                            </div>

                            <div>

                                <label className="mb-2 block text-sm font-medium">

                                    Maximum Salary

                                </label>

                                <input

                                    type="number"

                                    min="0"

                                    name="salary.max"

                                    value={form.salary.max}

                                    onChange={handleChange}

                                    className="
                        h-12
                        w-full
                        rounded-xl
                        border
                        border-slate-300
                        bg-white
                        px-4
                        transition
                        focus:border-[#0D3B8E]
                        focus:ring-4
                        focus:ring-blue-100
                        "

                                />

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* ==========================================================
Qualification & Skills
========================================================== */}

            <div className="grid gap-6 xl:grid-cols-2">

                {/* Qualification */}

                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                    <div className="border-b bg-slate-50 px-6 py-5">

                        <div className="flex items-center gap-3">

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100">

                                <GraduationCap
                                    size={22}
                                    className="text-purple-700"
                                />

                            </div>

                            <div>

                                <h2 className="text-xl font-bold">

                                    Qualification

                                </h2>

                                <p className="text-sm text-slate-500">

                                    Educational requirement for this job.

                                </p>

                            </div>

                        </div>

                    </div>

                    <div className="space-y-5 p-6">

                        <div>

                            <label className="mb-2 block text-sm font-medium">

                                Required Qualification

                            </label>

                            <input

                                name="qualification"

                                value={form.qualification}

                                onChange={handleChange}

                                placeholder="B.Tech / MBA / MCA"

                                className="
                    h-12
                    w-full
                    rounded-xl
                    border
                    border-slate-300
                    bg-slate-50
                    px-4
                    transition
                    focus:border-[#0D3B8E]
                    focus:bg-white
                    focus:ring-4
                    focus:ring-blue-100
                    "

                            />

                        </div>

                        <div>

                            <label className="mb-2 block text-sm font-medium">

                                Application Last Date

                            </label>

                            <input

                                type="date"

                                name="lastDate"

                                value={form.lastDate}

                                onChange={handleChange}

                                className="
                    h-12
                    w-full
                    rounded-xl
                    border
                    border-slate-300
                    bg-slate-50
                    px-4
                    transition
                    focus:border-[#0D3B8E]
                    focus:bg-white
                    focus:ring-4
                    focus:ring-blue-100
                    "

                            />

                        </div>

                    </div>

                </div>

                {/* Skills */}

                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                    <div className="border-b bg-slate-50 px-6 py-5">

                        <div className="flex items-center gap-3">

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-100">

                                <Sparkles
                                    size={22}
                                    className="text-yellow-600"
                                />

                            </div>

                            <div>

                                <h2 className="text-xl font-bold">

                                    Required Skills

                                </h2>

                                <p className="text-sm text-slate-500">

                                    Separate skills using comma (,)

                                </p>

                            </div>

                        </div>

                    </div>

                    <div className="p-6">

                        <label className="mb-2 block text-sm font-medium">

                            Required Skills

                        </label>

                        <input

                            type="text"

                            value={skillInput}

                            onChange={(e) =>

                                setSkillInput(e.target.value)

                            }

                            onKeyDown={handleSkillKeyDown}

                            placeholder="Type skill and press Enter"

                            className="
        h-12
        w-full
        rounded-xl
        border
        border-slate-300
        bg-slate-50
        px-4
        transition
        focus:border-[#0D3B8E]
        focus:bg-white
        focus:ring-4
        focus:ring-blue-100
        "

                        />

                        <p className="mt-2 text-sm text-slate-500">

                            Press Enter after each skill.

                        </p>

                        <div className="mt-5 flex flex-wrap gap-3">

                            {form.skills.map((skill, index) => (

                                <div

                                    key={index}

                                    className="
                flex
                items-center
                gap-2
                rounded-full
                bg-blue-100
                px-4
                py-2
                text-sm
                font-medium
                text-blue-700
                "

                                >

                                    {skill}

                                    <button

                                        type="button"

                                        onClick={() => removeSkill(skill)}

                                        className="font-bold"

                                    >

                                        ×

                                    </button>

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            </div>



            {/* ==========================================================
Job Description
========================================================== */}

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                <div className="border-b bg-slate-50 px-6 py-5">

                    <div className="flex items-center gap-3">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-100">

                            <FileText
                                size={22}
                                className="text-cyan-700"
                            />

                        </div>

                        <div>

                            <h2 className="text-xl font-bold">

                                Job Description

                            </h2>

                            <p className="text-sm text-slate-500">

                                Explain this position in detail.

                            </p>

                        </div>

                    </div>

                </div>

                <div className="p-6">

                    <textarea

                        rows={10}

                        required

                        name="description"

                        value={form.description}

                        onChange={handleChange}

                        placeholder="Write complete job description..."

                        className="
            w-full
            rounded-2xl
            border
            border-slate-300
            bg-slate-50
            px-5
            py-4
            resize-none
            transition-all
            focus:border-[#0D3B8E]
            focus:bg-white
            focus:ring-4
            focus:ring-blue-100
            "

                    />

                </div>

            </div>

            {/* ==========================================================
Responsibilities & Benefits
========================================================== */}

            <div className="grid gap-6 xl:grid-cols-2">

                {/* Responsibilities */}

                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                    <div className="border-b bg-slate-50 px-6 py-5">

                        <div className="flex items-center gap-3">

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100">

                                <ClipboardList
                                    size={22}
                                    className="text-orange-700"
                                />

                            </div>

                            <div>

                                <h2 className="text-xl font-bold">

                                    Responsibilities

                                </h2>

                                <p className="text-sm text-slate-500">

                                    One responsibility per line.

                                </p>

                            </div>

                        </div>

                    </div>

                    <div className="p-6">

                        <textarea

                            rows={10}

                            name="responsibilities"

                            value={form.responsibilities}

                            onChange={handleChange}

                            placeholder={`Develop APIs
Lead Team
Client Communication
Testing
Deployment`}

                            className="
                w-full
                rounded-2xl
                border
                border-slate-300
                bg-slate-50
                px-5
                py-4
                resize-none
                transition
                focus:border-[#0D3B8E]
                focus:bg-white
                focus:ring-4
                focus:ring-blue-100
                "

                        />

                    </div>

                </div>

                {/* Benefits */}

                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

                    <div className="border-b bg-slate-50 px-6 py-5">

                        <div className="flex items-center gap-3">

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100">

                                <Gift
                                    size={22}
                                    className="text-emerald-700"
                                />

                            </div>

                            <div>

                                <h2 className="text-xl font-bold">

                                    Benefits

                                </h2>

                                <p className="text-sm text-slate-500">

                                    Mention all employee benefits.

                                </p>

                            </div>

                        </div>

                    </div>

                    <div className="p-6">

                        <textarea

                            rows={10}

                            name="benefits"

                            value={form.benefits}

                            onChange={handleChange}

                            placeholder={`PF
ESIC
Medical Insurance
Bonus
Paid Leave`}

                            className="
                w-full
                rounded-2xl
                border
                border-slate-300
                bg-slate-50
                px-5
                py-4
                resize-none
                transition
                focus:border-[#0D3B8E]
                focus:bg-white
                focus:ring-4
                focus:ring-blue-100
                "

                        />

                    </div>

                </div>

            </div>

            {/* ==========================================================
Footer
========================================================== */}

            <div className="sticky bottom-0 z-30 -mx-6 border-t border-slate-200 bg-white/95 px-8 py-5 backdrop-blur">

                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                    {/* Left */}

                    <div>

                        <h3 className="font-semibold text-slate-800">

                            Ready to Publish?

                        </h3>

                        <p className="mt-1 text-sm text-slate-500">

                            Verify all information before creating this job.

                        </p>

                    </div>

                    {/* Right */}

                    <div className="flex flex-wrap justify-end gap-3">

                        {/* Back */}

                        <button

                            type="button"

                            onClick={() => router.back()}

                            className="
                inline-flex
                items-center
                gap-2
                rounded-xl
                border
                border-slate-300
                bg-white
                px-5
                py-3
                font-medium
                transition
                hover:bg-slate-100
                "

                        >

                            <ArrowLeft size={18} />

                            Back

                        </button>

                        {/* Reset */}

                        <button

                            type="button"

                            onClick={() => setForm(initialState)}

                            className="
                inline-flex
                items-center
                gap-2
                rounded-xl
                border
                border-orange-300
                bg-orange-50
                px-5
                py-3
                font-medium
                text-orange-700
                transition
                hover:bg-orange-100
                "

                        >

                            <RotateCcw size={18} />

                            Reset

                        </button>

                        {/* Submit */}

                        <button

                            type="submit"

                            disabled={loading}

                            className="
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-gradient-to-r
                from-[#0D3B8E]
                via-[#1457D8]
                to-[#3478F6]
                px-8
                py-3
                font-semibold
                text-white
                shadow-lg
                transition-all
                hover:scale-[1.02]
                hover:shadow-xl
                disabled:cursor-not-allowed
                disabled:opacity-60
                "

                        >

                            <Save size={18} />

                            {

                                loading

                                    ?

                                    "Saving..."

                                    :

                                    defaultValues

                                        ?

                                        "Update Job"

                                        :

                                        "Create Job"

                            }

                        </button>

                    </div>

                </div>

            </div>

        </form>

    );

}