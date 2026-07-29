"use client";

import { useEffect, useRef, useState } from "react";

import { toast } from "sonner";

import {
    getMyProfile,
    updateMyProfile,
    uploadResume,
    uploadProfileImage,
} from "../../services/candidate.service";

import {
    User,
    Upload,
    FileText,
    Save,
} from "lucide-react";

export default function CandidateProfilePage() {

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [profile, setProfile] = useState(null);

    const [resume, setResume] = useState(null);

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [form, setForm] = useState({

        qualification: "",

        experience: 0,

        currentLocation: "",

        expectedSalary: 0,

        currentSalary: 0,

        linkedin: "",

        github: "",

        portfolio: "",

        skills: "",

    });
    const resumeRef = useRef(null);

    const imageRef = useRef(null);
    useEffect(() => {

        loadProfile();

    }, []);

    async function loadProfile() {

        try {

            setLoading(true);

            const res = await getMyProfile();

            setProfile(res.data);

            setPreview(
                res.data.profileImage?.url || ""
            );
            setForm({

                qualification: res.data.qualification || "",

                experience: res.data.experience || 0,

                currentLocation: res.data.currentLocation || "",

                expectedSalary: res.data.expectedSalary || 0,

                currentSalary: res.data.currentSalary || 0,

                linkedin: res.data.linkedin || "",

                github: res.data.github || "",

                portfolio: res.data.portfolio || "",

                skills: res.data.skills?.join(", ") || "",

            });

        }

        catch {

            toast.error("Unable to load profile");

        }

        finally {

            setLoading(false);

        }

    }

    function handleChange(e) {

        const {

            name,

            value

        } = e.target;

        setForm(prev => ({

            ...prev,

            [name]: value

        }));

    }

    async function handleSave() {

        try {

            setSaving(true);

            const res = await updateMyProfile({

                ...form,

                experience: Number(form.experience),

                expectedSalary: Number(form.expectedSalary),

                currentSalary: Number(form.currentSalary),

                skills: form.skills
                    .split(",")
                    .map(item => item.trim())
                    .filter(Boolean)

            });

            toast.success("Profile Updated Successfully");

            // Latest profile reload
            await loadProfile();

            // File selections reset
            setResume(null);
            setImage(null);

        }

        catch {

            toast.error("Update Failed");

        }

        finally {

            setSaving(false);

        }

    }

    async function handleResume() {

        if (!resume) return;

        const fd = new FormData();

        fd.append(

            "resume",

            resume

        );

        try {

            await uploadResume(fd);

            toast.success("Resume Uploaded");
            setResume(null);

            loadProfile();

        }

        catch {

            toast.error("Upload Failed");

        }

    }

    async function handleImage() {

        if (!image) return;

        const fd = new FormData();

        fd.append(

            "profileImage",

            image

        );

        try {

            await uploadProfileImage(fd);

            toast.success("Profile Image Updated");
            setImage(null);

            loadProfile();

        }

        catch {

            toast.error("Upload Failed");

        }

    }
    useEffect(() => {

        return () => {

            if (preview.startsWith("blob:")) {

                URL.revokeObjectURL(preview);

            }

        };

    }, [preview]);

    if (loading) {

        return (

            <div className="p-10">

                Loading...

            </div>

        );

    }

    return (

        <div className="space-y-8">

            {/* ================= Header ================= */}

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">

                    <div className="relative">

                        {
                            profile.profileImage?.url ?

                                <img

                                    src={profile.profileImage.url}
                                    width={130}
                                    height={130}
                                    className="
                            h-32
                            w-32
                            rounded-full
                            object-cover
                            border-4
                            border-[#EEF4FF]
                            shadow-lg
                            "

                                />

                                :

                                <div
                                    className="
                            flex
                            h-32
                            w-32
                            items-center
                            justify-center
                            rounded-full
                            bg-[#EEF4FF]
                            border-4
                            border-white
                            shadow-lg
                            "
                                >

                                    <User

                                        size={55}

                                        className="text-[#0D3B8E]"

                                    />

                                </div>

                        }

                    </div>

                    <div className="flex-1">

                        <h2 className="text-3xl font-bold text-slate-800">

                            {profile.user?.name}

                        </h2>

                        <p className="mt-2 text-slate-500">

                            {profile.user?.email}

                        </p>

                        <p className="text-slate-500">

                            {profile.user?.mobile}

                        </p>

                        <div className="mt-6 flex flex-wrap gap-3">

                            <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-[#0D3B8E]">

                                Candidate

                            </span>

                            <span className="rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-green-700">

                                Active

                            </span>

                        </div>

                    </div>

                </div>

            </div>



            {/* ================= Professional ================= */}

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

                <h3 className="mb-8 text-2xl font-bold text-slate-800">

                    Professional Information

                </h3>

                <div className="grid gap-6 md:grid-cols-2">

                    <Input
                        label="Qualification"
                        name="qualification"
                        value={form.qualification}
                        onChange={handleChange}
                    />

                    <Input
                        label="Experience (Years)"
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



            {/* ================= Skills ================= */}

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

                <h3 className="mb-6 text-2xl font-bold text-slate-800">

                    Skills

                </h3>

                <textarea

                    rows={5}

                    name="skills"

                    value={form.skills}

                    onChange={handleChange}

                    placeholder="React, Laravel, Node.js, PHP, MongoDB..."

                    className="
            w-full
            rounded-2xl
            border
            border-slate-300
            px-5
            py-4
            outline-none
            transition
            focus:border-[#0D3B8E]
            focus:ring-4
            focus:ring-[#0D3B8E]/10
            "

                />

            </div>



            {/* ================= Social ================= */}

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

                <h3 className="mb-8 text-2xl font-bold text-slate-800">

                    Social Profiles

                </h3>

                <div className="grid gap-6 md:grid-cols-2">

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

                    <div className="md:col-span-2">

                        <Input

                            label="Portfolio Website"

                            name="portfolio"

                            value={form.portfolio}

                            onChange={handleChange}

                        />

                    </div>

                </div>

            </div>



            {/* ================= Upload ================= */}

            <div className="grid lg:grid-cols-2 gap-8">

                {/* Resume */}

                <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

                    <h3 className="text-xl font-bold">

                        Resume

                    </h3>

                    <p className="mt-2 text-sm text-slate-500">

                        Upload PDF / DOC / DOCX

                    </p>

                    <input

                        ref={resumeRef}
                        type="file"
                        onChange={(e) => setResume(e.target.files?.[0])}

                        className="
                mt-6
                block
                w-full
                rounded-2xl
                border
                border-dashed
                border-slate-300
                p-5
                "

                    />

                    <button

                        onClick={handleResume}

                        className="
                mt-6
                inline-flex
                items-center
                gap-2
                rounded-2xl
                bg-green-600
                px-6
                py-3
                font-semibold
                text-white
                transition
                hover:bg-green-700
                "

                    >

                        <FileText size={18} />

                        Upload Resume

                    </button>

                </div>



                {/* Image */}

                <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

                    <h3 className="text-xl font-bold">

                        Profile Photo

                    </h3>

                    <p className="mt-2 text-sm text-slate-500">

                        JPG, PNG or WEBP

                    </p>

                    <div className="mt-6 flex justify-center">

                        {

                            preview ?

                                <img

                                    src={preview}

                                    className="
                h-36
                w-36
                rounded-full
                object-cover
                border-4
                border-[#EEF4FF]
                shadow-lg
                "

                                />

                                :

                                <div
                                    className="
                h-36
                w-36
                rounded-full
                bg-[#EEF4FF]
                border-4
                border-white
                flex
                items-center
                justify-center
                shadow-lg
                "
                                >

                                    <Upload
                                        size={38}
                                        className="text-[#0D3B8E]"
                                    />

                                </div>

                        }

                    </div>

                    <input
                        ref={imageRef}
                        type="file"
                        accept="image/*"
                        onChange={(e) => {

                            const file = e.target.files?.[0];

                            if (!file) return;

                            setImage(file);

                            setPreview(URL.createObjectURL(file));

                        }}

                        className="
        mt-6
        block
        w-full
        rounded-2xl
        border
        border-dashed
        border-slate-300
        p-5
        "

                    />

                    <button

                        onClick={handleImage}

                        disabled={!image}

                        className="
        mt-6
        inline-flex
        items-center
        gap-2
        rounded-2xl
        bg-[#0D3B8E]
        px-6
        py-3
        font-semibold
        text-white
        disabled:opacity-50
        hover:bg-[#082D73]
        "

                    >

                        <Upload size={18} />

                        Upload Image

                    </button>

                </div>

            </div>



            {/* ================= Save ================= */}

            <div className="flex justify-end">

                <button

                    onClick={handleSave}

                    disabled={saving}

                    className="
            inline-flex
            items-center
            gap-3
            rounded-2xl
            bg-[#0D3B8E]
            px-8
            py-4
            text-white
            font-semibold
            shadow-lg
            transition-all
            hover:bg-[#0B327A]
            hover:shadow-xl
            disabled:opacity-60
            "

                >

                    <Save size={18} />

                    {

                        saving

                            ?

                            "Saving Changes..."

                            :

                            "Save Profile"

                    }

                </button>

            </div>

        </div>

    );

}

function Input({ label, ...props }) {

    return (

        <div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">

                {label}

            </label>

            <input

                {...props}

                className="
                w-full
                rounded-2xl
                border
                border-slate-300
                bg-white
                px-5
                py-3.5
                outline-none
                transition
                focus:border-[#0D3B8E]
                focus:ring-4
                focus:ring-[#0D3B8E]/10
                "

            />

        </div>

    );

}