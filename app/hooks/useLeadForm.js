"use client";

import { useEffect, useState } from "react";

import {
    createLead,
    updateLead,
} from "../services/lead.service";

import validateLead from "../components/admin/leads/validation";

import { defaultLeadForm } from "../utils/leadFormDefaults";

export default function useLeadForm({

    mode = "create",

    initialValues = {},

}) {

    const [form, setForm] = useState({
        ...defaultLeadForm,
    });

    const [errors, setErrors] = useState({});

    const [loading, setLoading] = useState(false);

    // ===========================
    // Fill form when editing
    // ===========================

    useEffect(() => {

        if (mode === "edit" && initialValues?._id) {

            setForm({

                ...defaultLeadForm,

                ...initialValues,

                expectedCloseDate:
                    initialValues.expectedCloseDate
                        ? initialValues.expectedCloseDate
                              .toString()
                              .substring(0, 10)
                        : "",

                nextFollowupDate:
                    initialValues.nextFollowupDate
                        ? initialValues.nextFollowupDate
                              .toString()
                              .substring(0, 10)
                        : "",

            });

            setErrors({});
        }

    }, [initialValues, mode]);

    // ===========================
    // Input Change
    // ===========================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (errors[name]) {

            setErrors((prev) => ({
                ...prev,
                [name]: "",
            }));

        }

    };

    // ===========================
    // Set Single Value
    // ===========================

    const setValue = (name, value) => {

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

    };

    // ===========================
    // Reset Form
    // ===========================

    const reset = () => {

        setForm({
            ...defaultLeadForm,
        });

        setErrors({});

    };

    // ===========================
    // Submit
    // ===========================

    const handleSubmit = async () => {

        const validationErrors = validateLead(form);

        if (Object.keys(validationErrors).length) {

            setErrors(validationErrors);

            return {
                success: false,
            };

        }

        try {

            setLoading(true);

            let response;

            if (mode === "create") {

                response = await createLead(form);

            } else {

                response = await updateLead(
                    initialValues._id,
                    form
                );

            }

            return {
                success: true,
                data: response,
            };

        } catch (error) {

            console.error(error);

            return {
                success: false,
                error,
            };

        } finally {

            setLoading(false);

        }

    };

    return {

        form,

        errors,

        loading,

        handleChange,

        handleSubmit,

        setValue,

        reset,

        setForm,

    };

}