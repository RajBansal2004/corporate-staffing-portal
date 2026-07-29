"use client";

import { useRouter } from "next/navigation";

import useLeadForm from "../../../hooks/useLeadForm";

import CompanySection from "./sections/CompanySection";
import ContactSection from "./sections/ContactSection";
import AddressSection from "./sections/AddressSection";
import LeadInformationSection from "./sections/LeadInformationSection";
import ProposalSection from "./sections/ProposalSection";
import FollowupSection from "./sections/FollowupSection";
import SocialSection from "./sections/SocialSection";
import NotesSection from "./sections/NotesSection";

export default function LeadForm({

    mode = "create",

    initialValues = {},

}) {

    const router = useRouter();

    const {

        form,

        errors,

        loading,

        handleChange,

        handleSubmit,

        setValue,

    } = useLeadForm({

        mode,

        initialValues,

    });

    const submit = async (e) => {

        e.preventDefault();

        const response = await handleSubmit();

        if (response.success) {

            router.push("/admin/leads");

        }

    };

    return (

        <form
            onSubmit={submit}
            className="space-y-6 pb-32"
        >

            <CompanySection
                form={form}
                errors={errors}
                onChange={handleChange}
            />

            <ContactSection
                form={form}
                errors={errors}
                onChange={handleChange}
            />

            <AddressSection
                form={form}
                errors={errors}
                onChange={handleChange}
            />

            <LeadInformationSection
                form={form}
                errors={errors}
                onChange={handleChange}
                setValue={setValue}
            />

            <ProposalSection
                form={form}
                errors={errors}
                onChange={handleChange}
            />

            <FollowupSection
                form={form}
                errors={errors}
                onChange={handleChange}
            />

            <SocialSection
                form={form}
                errors={errors}
                onChange={handleChange}
            />

            <NotesSection
                form={form}
                errors={errors}
                onChange={handleChange}
            />

            {/* Sticky Footer */}

            <div
                className="
    sticky
    bottom-0
    z-30
    rounded-2xl
    border
    border-slate-200
    bg-white
    shadow-lg
    px-6
    py-4
"
            >

                <div
                    className="
                    mx-auto
                    flex
                    max-w-7xl
                    justify-end
                    gap-3
                "
                >

                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="
                        rounded-xl
                        border
                        border-slate-300
                        px-6
                        py-3
                    "
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="
                        rounded-xl
                        bg-[#0D3B8E]
                        px-8
                        py-3
                        font-semibold
                        text-white
                        hover:bg-[#082F74]
                        disabled:opacity-50
                    "
                    >
                        {

                            loading

                                ? "Saving..."

                                : mode === "create"

                                    ? "Create Lead"

                                    : "Update Lead"

                        }

                    </button>

                </div>

            </div>

        </form>

    );

}