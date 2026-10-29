
"use client";

import { useEffect, useState } from "react";

const createInitialState = () => ({
    client: "",
    siteName: "",
    contactPerson: "",
    contactNumber: "",
    email: "",
    address: "",
    city: "",
    state: "",
    country: "India",
    pincode: "",
    shiftPattern: "General",
    workingHours: {
        start: "",
        end: "",
    },
    contractStartDate: "",
    contractEndDate: "",
    remarks: "",
    status: "Active",
});

const fieldClass =
    "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-100";

const labelClass =
    "mb-2 block text-sm font-medium text-slate-700";

export default function SiteForm({
    defaultValues = null,
    clients = [],
    onSubmit,
    loading = false,
}) {
    const [form, setForm] = useState(createInitialState);
    const [errors, setErrors] = useState({});
    const [submitError, setSubmitError] = useState("");

    useEffect(() => {
        if (!defaultValues) {
            setForm(createInitialState());
            setErrors({});
            return;
        }

        setForm({
            ...createInitialState(),
            ...defaultValues,
            client:
                typeof defaultValues.client === "object"
                    ? defaultValues.client?._id || ""
                    : defaultValues.client || "",
            workingHours: {
                start: defaultValues.workingHours?.start || "",
                end: defaultValues.workingHours?.end || "",
            },
            contractStartDate:
                defaultValues.contractStartDate?.slice(0, 10) || "",
            contractEndDate:
                defaultValues.contractEndDate?.slice(0, 10) || "",
        });

        setErrors({});
    }, [defaultValues]);

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: "",
        }));

        setSubmitError("");
    }

    function handleWorkingHours(event) {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            workingHours: {
                ...previous.workingHours,
                [name]: value,
            },
        }));

        setErrors((previous) => ({
            ...previous,
            workingHours: "",
        }));
    }

    function validate() {
        const nextErrors = {};

        if (!form.client) {
            nextErrors.client = "Please select a client.";
        } else if (
            !clients.some((client) => client._id === form.client)
        ) {
            nextErrors.client =
                "Selected client is unavailable. Please select again.";
        }

        if (!form.siteName.trim()) {
            nextErrors.siteName = "Site name is required.";
        }

        if (!form.address.trim()) {
            nextErrors.address = "Address is required.";
        }

        if (
            form.email.trim() &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
        ) {
            nextErrors.email = "Enter a valid email address.";
        }

        if (
            form.contractStartDate &&
            form.contractEndDate &&
            form.contractEndDate < form.contractStartDate
        ) {
            nextErrors.contractEndDate =
                "End date cannot be before start date.";
        }

        if (
            form.workingHours.start &&
            form.workingHours.end &&
            form.workingHours.end <= form.workingHours.start
        ) {
            nextErrors.workingHours =
                "End time must be later than start time.";
        }

        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (loading || !validate()) return;

        setSubmitError("");

        const payload = {
            ...form,
            client: form.client,
            siteName: form.siteName.trim(),
            contactPerson: form.contactPerson.trim(),
            contactNumber: form.contactNumber.trim(),
            email: form.email.trim(),
            address: form.address.trim(),
            city: form.city.trim(),
            state: form.state.trim(),
            country: form.country.trim(),
            pincode: form.pincode.trim(),
            remarks: form.remarks.trim(),
        };

        try {
            await onSubmit(payload);
        } catch (error) {
            setSubmitError(
                error?.response?.data?.message ||
                    error?.message ||
                    "Unable to save client site. Please try again."
            );
        }
    }

    function resetForm() {
        setForm(
            defaultValues
                ? {
                      ...createInitialState(),
                      ...defaultValues,
                      client:
                          typeof defaultValues.client === "object"
                              ? defaultValues.client?._id || ""
                              : defaultValues.client || "",
                      workingHours: {
                          start: defaultValues.workingHours?.start || "",
                          end: defaultValues.workingHours?.end || "",
                      },
                      contractStartDate:
                          defaultValues.contractStartDate?.slice(0, 10) || "",
                      contractEndDate:
                          defaultValues.contractEndDate?.slice(0, 10) || "",
                  }
                : createInitialState()
        );

        setErrors({});
        setSubmitError("");
    }

    function ErrorMessage({ name }) {
        return errors[name] ? (
            <p className="mt-1 text-sm text-red-600" role="alert">
                {errors[name]}
            </p>
        ) : null;
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-8 p-6">
            {submitError && (
                <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                    {submitError}
                </div>
            )}

            {/* Client and Basic Information */}
            <section>
                <h2 className="mb-5 border-b pb-3 text-lg font-semibold text-slate-900">
                    Client & Site Information
                </h2>

                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label className={labelClass} htmlFor="client">
                            Client <span className="text-red-500">*</span>
                        </label>

                        <select
                            id="client"
                            name="client"
                            value={form.client}
                            onChange={handleChange}
                            className={fieldClass}
                            disabled={loading}
                            required
                        >
                            <option value="">Select a client</option>

                            {clients.map((client) => (
                                <option key={client._id} value={client._id}>
                                    {client.companyName ||
                                        client.name ||
                                        "Unnamed Client"}
                                    {client.clientCode
                                        ? ` (${client.clientCode})`
                                        : ""}
                                </option>
                            ))}
                        </select>

                        <ErrorMessage name="client" />

                        {clients.length === 0 && (
                            <p className="mt-1 text-sm text-amber-700">
                                No clients loaded. Refresh the page or check
                                the clients API.
                            </p>
                        )}
                    </div>

                    <div>
                        <label className={labelClass} htmlFor="siteName">
                            Site Name <span className="text-red-500">*</span>
                        </label>

                        <input
                            id="siteName"
                            name="siteName"
                            value={form.siteName}
                            onChange={handleChange}
                            className={fieldClass}
                            placeholder="e.g. New Delhi Head Office"
                            required
                            maxLength={150}
                            disabled={loading}
                        />

                        <ErrorMessage name="siteName" />
                    </div>

                    <div>
                        <label className={labelClass} htmlFor="contactPerson">
                            Contact Person
                        </label>
                        <input
                            id="contactPerson"
                            name="contactPerson"
                            value={form.contactPerson}
                            onChange={handleChange}
                            className={fieldClass}
                            maxLength={100}
                            disabled={loading}
                        />
                    </div>

                    <div>
                        <label className={labelClass} htmlFor="contactNumber">
                            Contact Number
                        </label>
                        <input
                            id="contactNumber"
                            name="contactNumber"
                            type="tel"
                            value={form.contactNumber}
                            onChange={handleChange}
                            className={fieldClass}
                            maxLength={20}
                            disabled={loading}
                        />
                    </div>

                    <div>
                        <label className={labelClass} htmlFor="email">
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            className={fieldClass}
                            maxLength={254}
                            disabled={loading}
                        />
                        <ErrorMessage name="email" />
                    </div>
                </div>
            </section>

            {/* Address */}
            <section>
                <h2 className="mb-5 border-b pb-3 text-lg font-semibold text-slate-900">
                    Address Information
                </h2>

                <div className="grid gap-5 md:grid-cols-2">
                    <div className="md:col-span-2">
                        <label className={labelClass} htmlFor="address">
                            Address <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            id="address"
                            name="address"
                            rows={3}
                            value={form.address}
                            onChange={handleChange}
                            className={fieldClass}
                            required
                            maxLength={1000}
                            disabled={loading}
                        />
                        <ErrorMessage name="address" />
                    </div>

                    {[
                        ["city", "City"],
                        ["state", "State"],
                        ["country", "Country"],
                        ["pincode", "Pincode"],
                    ].map(([name, label]) => (
                        <div key={name}>
                            <label className={labelClass} htmlFor={name}>
                                {label}
                            </label>
                            <input
                                id={name}
                                name={name}
                                value={form[name]}
                                onChange={handleChange}
                                className={fieldClass}
                                maxLength={name === "pincode" ? 12 : 100}
                                disabled={loading}
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* Operations */}
            <section>
                <h2 className="mb-5 border-b pb-3 text-lg font-semibold text-slate-900">
                    Operations
                </h2>

                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label className={labelClass} htmlFor="shiftPattern">
                            Shift Pattern
                        </label>
                        <select
                            id="shiftPattern"
                            name="shiftPattern"
                            value={form.shiftPattern}
                            onChange={handleChange}
                            className={fieldClass}
                            disabled={loading}
                        >
                            <option value="General">General</option>
                            <option value="Two Shift">Two Shift</option>
                            <option value="Three Shift">Three Shift</option>
                            <option value="Rotational">Rotational</option>
                        </select>
                    </div>

                    <div>
                        <label className={labelClass} htmlFor="status">
                            Status
                        </label>
                        <select
                            id="status"
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                            className={fieldClass}
                            disabled={loading}
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                            <option value="Closed">Closed</option>
                        </select>
                    </div>

                    <div>
                        <label className={labelClass} htmlFor="start">
                            Working Hours Start
                        </label>
                        <input
                            id="start"
                            type="time"
                            name="start"
                            value={form.workingHours.start}
                            onChange={handleWorkingHours}
                            className={fieldClass}
                            disabled={loading}
                        />
                    </div>

                    <div>
                        <label className={labelClass} htmlFor="end">
                            Working Hours End
                        </label>
                        <input
                            id="end"
                            type="time"
                            name="end"
                            value={form.workingHours.end}
                            onChange={handleWorkingHours}
                            className={fieldClass}
                            disabled={loading}
                        />
                        <ErrorMessage name="workingHours" />
                    </div>
                </div>
            </section>

            {/* Contract */}
            <section>
                <h2 className="mb-5 border-b pb-3 text-lg font-semibold text-slate-900">
                    Contract Details
                </h2>

                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label
                            className={labelClass}
                            htmlFor="contractStartDate"
                        >
                            Contract Start Date
                        </label>
                        <input
                            id="contractStartDate"
                            type="date"
                            name="contractStartDate"
                            value={form.contractStartDate}
                            onChange={handleChange}
                            className={fieldClass}
                            disabled={loading}
                        />
                    </div>

                    <div>
                        <label
                            className={labelClass}
                            htmlFor="contractEndDate"
                        >
                            Contract End Date
                        </label>
                        <input
                            id="contractEndDate"
                            type="date"
                            name="contractEndDate"
                            value={form.contractEndDate}
                            onChange={handleChange}
                            className={fieldClass}
                            disabled={loading}
                        />
                        <ErrorMessage name="contractEndDate" />
                    </div>
                </div>
            </section>

            {/* Remarks */}
            <section>
                <h2 className="mb-5 border-b pb-3 text-lg font-semibold text-slate-900">
                    Additional Information
                </h2>

                <label className={labelClass} htmlFor="remarks">
                    Remarks
                </label>
                <textarea
                    id="remarks"
                    name="remarks"
                    rows={4}
                    value={form.remarks}
                    onChange={handleChange}
                    className={fieldClass}
                    placeholder="Enter additional notes..."
                    maxLength={3000}
                    disabled={loading}
                />
            </section>

            {/* Actions */}
            <div className="flex flex-wrap justify-end gap-3 border-t pt-6">
                <button
                    type="button"
                    onClick={resetForm}
                    disabled={loading}
                    className="rounded-xl border border-slate-300 px-5 py-3 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                >
                    Reset
                </button>

                <button
                    type="submit"
                    disabled={loading || clients.length === 0}
                    className="rounded-xl bg-[#0D3B8E] px-6 py-3 font-medium text-white transition hover:bg-[#082F74] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading
                        ? "Saving..."
                        : defaultValues
                        ? "Update Site"
                        : "Create Site"}
                </button>
            </div>
        </form>
    );
}
