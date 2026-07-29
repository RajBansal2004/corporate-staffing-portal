"use client";

import CompanySection from "./sections/CompanySection";
import ContactSection from "./sections/ContactSection";
import AddressSection from "./sections/AddressSection";
import LeadInformationSection from "./sections/LeadInformationSection";
import ProposalSection from "./sections/ProposalSection";
import FollowupSection from "./sections/FollowupSection";
import SocialSection from "./sections/SocialSection";
import NotesSection from "./sections/NotesSection";

export default function LeadForm({
    form,
    errors,
    loading,
    mode = "create",
    onChange,
    onSubmit,
    setValue,
    onCancel,
}) {

    return (

        <form
            onSubmit={onSubmit}
            className="space-y-6 pb-32"
        >

            <CompanySection
                form={form}
                errors={errors}
                onChange={onChange}
            />

            <ContactSection
                form={form}
                errors={errors}
                onChange={onChange}
            />

            <AddressSection
                form={form}
                errors={errors}
                onChange={onChange}
            />

            <LeadInformationSection
                form={form}
                errors={errors}
                onChange={onChange}
                setValue={setValue}
            />

            <ProposalSection
                form={form}
                errors={errors}
                onChange={onChange}
            />

            <FollowupSection
                form={form}
                errors={errors}
                onChange={onChange}
            />

            <SocialSection
                form={form}
                errors={errors}
                onChange={onChange}
            />

            <NotesSection
                form={form}
                errors={errors}
                onChange={onChange}
            />

            <div className="sticky bottom-0 z-30 rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-lg">

                <div className="mx-auto flex max-w-7xl justify-end gap-3">

                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-xl border border-slate-300 px-6 py-3"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="rounded-xl bg-[#0D3B8E] px-8 py-3 font-semibold text-white disabled:opacity-50"
                    >
                        {loading
                            ? "Saving..."
                            : mode === "create"
                                ? "Create Lead"
                                : "Update Lead"}
                    </button>

                </div>

            </div>

        </form>

    );

}