"use client";

import { useEffect, useState } from "react";

const initialState = {

    name: "",

    email: "",

    mobile: "",

    password: "",

    qualification: "",

    experience: 0,

    currentLocation: "",

    expectedSalary: 0,

    currentSalary: 0,

    skills: "",

    linkedin: "",

    github: "",

    portfolio: "",

    resume: null,

};

export default function CandidateForm({

    defaultValues,

    onSubmit,

    loading,

}) {

    const [form, setForm] = useState(initialState);

    useEffect(() => {

        if (!defaultValues) {

            setForm(initialState);

            return;

        }

        setForm({

            ...initialState,

            ...defaultValues,

            name:

                defaultValues.user?.name ||

                defaultValues.name ||

                "",

            email:

                defaultValues.user?.email ||

                defaultValues.email ||

                "",

            mobile:

                defaultValues.user?.mobile ||

                defaultValues.mobile ||

                "",

            password: "",

            skills:

                defaultValues.skills?.join(", ") ||

                "",

        });

    }, [defaultValues]);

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

    function handleFile(e) {

        setForm(prev => ({

            ...prev,

            resume: e.target.files[0],

        }));

    }

    function submit(e) {

        e.preventDefault();

        const fd = new FormData();

        fd.append("name", form.name);

        fd.append("email", form.email);

        fd.append("mobile", form.mobile);

        if (form.password)

            fd.append(

                "password",

                form.password

            );

        fd.append(

            "qualification",

            form.qualification

        );

        fd.append(

            "experience",

            form.experience

        );

        fd.append(

            "currentLocation",

            form.currentLocation

        );

        fd.append(

            "expectedSalary",

            form.expectedSalary

        );

        fd.append(

            "currentSalary",

            form.currentSalary

        );

        fd.append(

            "linkedin",

            form.linkedin

        );

        fd.append(

            "github",

            form.github

        );

        fd.append(

            "portfolio",

            form.portfolio

        );

        fd.append(

            "skills",

            JSON.stringify(

                form.skills

                    .split(",")

                    .map(item=>item.trim())

                    .filter(Boolean)

            )

        );

        if(form.resume){

            fd.append(

                "resume",

                form.resume

            );

        }

        onSubmit(fd);

    }

    return(

        <form

            onSubmit={submit}

            className="space-y-8"

        >

            {/* Login */}

            <div className="rounded-2xl border bg-white p-6">

                <h2 className="mb-6 text-xl font-bold">

                    Login Details

                </h2>

                <div className="grid gap-5 md:grid-cols-2">

                    <Input

                        label="Full Name"

                        name="name"

                        value={form.name}

                        onChange={handleChange}

                        required

                    />

                    <Input

                        label="Email"

                        type="email"

                        name="email"

                        value={form.email}

                        onChange={handleChange}

                        required

                    />

                    <Input

                        label="Mobile"

                        name="mobile"

                        value={form.mobile}

                        onChange={handleChange}

                        required

                    />

                    <Input

                        label="Password"

                        type="password"

                        name="password"

                        value={form.password}

                        onChange={handleChange}

                        required={!defaultValues}

                    />

                </div>

            </div>

            {/* Professional */}

            <div className="rounded-2xl border bg-white p-6">

                <h2 className="mb-6 text-xl font-bold">

                    Professional Details

                </h2>

                <div className="grid gap-5 md:grid-cols-2">

                    <Input

                        label="Qualification"

                        name="qualification"

                        value={form.qualification}

                        onChange={handleChange}

                    />

                    <Input

                        label="Experience"

                        type="number"

                        name="experience"

                        value={form.experience}

                        onChange={handleChange}

                    />

                    <Input

                        label="Current Location"

                        name="currentLocation"

                        value={form.currentLocation}

                        onChange={handleChange}

                    />

                    <Input

                        label="Expected Salary"

                        type="number"

                        name="expectedSalary"

                        value={form.expectedSalary}

                        onChange={handleChange}

                    />

                    <Input

                        label="Current Salary"

                        type="number"

                        name="currentSalary"

                        value={form.currentSalary}

                        onChange={handleChange}

                    />

                </div>

            </div>

            {/* Skills */}

            <div className="rounded-2xl border bg-white p-6">

                <h2 className="mb-6 text-xl font-bold">

                    Skills

                </h2>

                <textarea

                    rows={4}

                    name="skills"

                    value={form.skills}

                    onChange={handleChange}

                    placeholder="React, Laravel, PHP, Node"

                    className="w-full rounded-xl border px-4 py-3"

                />

            </div>

            {/* Social */}

            <div className="rounded-2xl border bg-white p-6">

                <h2 className="mb-6 text-xl font-bold">

                    Social Links

                </h2>

                <div className="grid gap-5">

                    <Input

                        label="LinkedIn"

                        name="linkedin"

                        value={form.linkedin}

                        onChange={handleChange}

                    />

                    <Input

                        label="Github"

                        name="github"

                        value={form.github}

                        onChange={handleChange}

                    />

                    <Input

                        label="Portfolio"

                        name="portfolio"

                        value={form.portfolio}

                        onChange={handleChange}

                    />

                </div>

            </div>

            <div className="flex justify-end">

                <button

                    disabled={loading}

                    className="rounded-xl bg-[#0D3B8E] px-8 py-3 font-semibold text-white"

                >

                    {

                        loading

                        ?

                        "Saving..."

                        :

                        defaultValues

                        ?

                        "Update Candidate"

                        :

                        "Create Candidate"

                    }

                </button>

            </div>

        </form>

    );

}

function Input({

    label,

    ...props

}){

    return(

        <div>

            <label className="mb-2 block text-sm font-medium">

                {label}

            </label>

            <input

                {...props}

                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

            />

        </div>

    );

}