"use client";

import { useEffect } from "react";

import Modal from "../../../../components/admin/common/Modal";
import LeadForm from "../LeadForms";
import useLeadForm from "../../../../hooks/useLeadForm";

export default function EditLeadModal({
    open,
    onClose,
    lead,
    onSuccess,
}) {

    const {
        form,
        errors,
        loading,
        handleChange,
        handleSubmit,
        setValue,
        reset,
    } = useLeadForm({
        mode: "edit",
        initialValues: lead || {},
    });

    useEffect(() => {

        if (!open) {
            reset();
        }

    }, [open]);

    const submit = async (e) => {

        e.preventDefault();

        const res = await handleSubmit();

        if (res.success) {

            onSuccess?.();

            onClose();

        }

    };

    if (!lead) return null;

    return (

        <Modal
            open={open}
            onClose={onClose}
            title="Edit Lead"
            size="max-w-7xl"
        >

            <LeadForm
                mode="edit"
                form={form}
                errors={errors}
                loading={loading}
                onChange={handleChange}
                onSubmit={submit}
                setValue={setValue}
                onCancel={onClose}
            />

        </Modal>

    );

}