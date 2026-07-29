"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
    Save,
    ArrowLeft,
    Loader2
} from "lucide-react";

import Loading from "../../../components/employee/profile/loading";

import PersonalForm from "../../../components/employee/profile/PersonalForm";
import EmploymentForm from "../../../components/employee/profile/EmploymentForm";
import BankForm from "../../../components/employee/profile/BankForm";
import EmergencyForm from "../../../components/employee/profile/EmergencyForm";
import DocumentsUpload from "../../../components/employee/profile/DocumentsUpload";
import ImageUploader from "../../../components/employee/profile/ImageUploader";

import {
    getMyProfile,
    updateMyProfile
} from "../../../services/employee.service";
import { toast } from "sonner";

export default function EditProfilePage() {

    const router = useRouter();

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [employee, setEmployee] = useState(null);

    const [formData, setFormData] = useState({

        name: "",

        email: "",

        mobile: "",

        employeeCode: "",

        department: "",

        designation: "",

        reportingManager: "",

        joiningDate: "",

        status: "",

        basicSalary: "",

        grossSalary: "",

        profileImage: "",

        documents: []

    });

    const loadProfile = async () => {

        try {

            const res = await getMyProfile();

            if (res.success) {

                setEmployee(res.data);

                setFormData({

                    name: res.data.name || "",

                    email: res.data.email || "",

                    mobile: res.data.mobile || "",

                    employeeCode: res.data.employeeCode || "",

                    department: res.data.department || "",

                    designation: res.data.designation || "",

                    reportingManager: res.data.reportingManager || "",

                    joiningDate: res.data.joiningDate
                        ? res.data.joiningDate.substring(0, 10)
                        : "",

                    status: res.data.status || "",

                    basicSalary: res.data.basicSalary || "",

                    grossSalary: res.data.grossSalary || "",

                    profileImage: res.data.profileImage || "",

                    documents: res.data.documents || []

                });

            }

        } catch (err) {

            console.log(err);

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadProfile();

    }, []);

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({

            ...prev,

            [name]: value

        }));

    };

    const handleSave = async () => {

        try {

            setSaving(true);

            const res = await updateMyProfile(formData);

            if (res.success) {

                toast.success("Profile Updated Successfully");

                router.push("/employee/profile");

            }

        } catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Update Failed"

            );

        } finally {

            setSaving(false);

        }

    };

    if (loading) {

        return <Loading />;

    }

    return (

        <div className="min-h-screen bg-slate-100">

            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                        {/* Left */}
                        <div>

                            <button
                                onClick={() => router.back()}
                                className="mb-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
                            >
                                <ArrowLeft size={18} />
                                Back
                            </button>

                            <h1 className="text-3xl font-bold text-slate-900">
                                Edit Profile
                            </h1>

                            <p className="mt-2 max-w-xl text-sm text-slate-500">
                                Keep your personal information up to date. Changes made here
                                will be reflected across your employee account.
                            </p>

                            {/* Breadcrumb */}
                            <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
                                <span>Dashboard</span>

                                <span>/</span>

                                <span>Profile</span>

                                <span>/</span>

                                <span className="font-semibold text-blue-700">
                                    Edit Profile
                                </span>
                            </div>

                        </div>

                        {/* Right */}
                        <div className="flex flex-wrap items-center gap-3">

                            <button
                                onClick={() => router.back()}
                                className="
        h-11
        rounded-xl
        border
        border-slate-300
        bg-white
        px-5
        text-sm
        font-semibold
        text-slate-700
        transition-all
        hover:border-slate-400
        hover:bg-slate-50
    "
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSave}
                                disabled={saving}
                                className="
        inline-flex
        h-11
        items-center
        gap-2
        rounded-xl
        bg-blue-700
        px-6
        text-sm
        font-semibold
        text-white
        shadow-sm
        transition-all
        hover:bg-blue-800
        hover:shadow-md
        active:scale-[0.98]
        disabled:cursor-not-allowed
        disabled:bg-blue-400
        disabled:shadow-none
    "
                            >
                                {saving ? (
                                    <>
                                        <Loader2 size={18} className="animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save size={18} />
                                        Save Changes
                                    </>
                                )}
                            </button>

                        </div>

                    </div>

                </div>
                <div className="grid gap-6 lg:grid-cols-3">

                    {/* Left */}

                    <div className="space-y-6">

                        <ImageUploader

                            formData={formData}

                            setFormData={setFormData}

                        />

                        <DocumentsUpload

                            formData={formData}

                            setFormData={setFormData}

                        />

                    </div>

                    {/* Right */}

                    <div className="space-y-6 lg:col-span-2">

                        <PersonalForm
                            formData={formData}
                            handleChange={handleChange}
                        />

                        <EmploymentForm
                            formData={formData}
                            handleChange={handleChange}
                        />

                        <BankForm
                            formData={formData}
                            handleChange={handleChange}
                        />

                        <EmergencyForm
                            formData={formData}
                            handleChange={handleChange}
                        />

                    </div>
                </div>

            </div>

        </div>
    );

}