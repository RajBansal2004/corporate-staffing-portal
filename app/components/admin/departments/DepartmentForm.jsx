"use client";

import { useEffect, useState } from "react";
import {
    Building2,
    Info,
    MapPinned,
    Phone,
    XCircle,
    Save,
} from "lucide-react";


// =====================================================
// INITIAL STATE
// =====================================================

const INITIAL_FORM = {
    departmentName: "",
    departmentType: "Main Department",

    email: "",
    phone: "",

    gstNumber: "",
    panNumber: "",

    address: "",
    city: "",
    state: "",
    country: "India",
    pincode: "",

    openingDate: "",
    status: "Active",

    remarks: "",
};


// =====================================================
// DATE FORMATTER
// =====================================================

function formatDateForInput(value) {

    if (!value) {
        return "";
    }

    try {

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return "";
        }

        return date.toISOString().split("T")[0];

    } catch {

        return "";

    }

}


// =====================================================
// NORMALIZE DEFAULT VALUES
// =====================================================

function normalizeDepartment(data) {

    if (!data) {

        return {
            ...INITIAL_FORM,
        };

    }


    return {

        ...INITIAL_FORM,

        ...data,

        departmentName:
            data.departmentName || "",

        departmentType:
            data.departmentType ||
            "Main Department",

        email:
            data.email || "",

        phone:
            data.phone || "",

        gstNumber:
            data.gstNumber || "",

        panNumber:
            data.panNumber || "",

        address:
            data.address || "",

        city:
            data.city || "",

        state:
            data.state || "",

        country:
            data.country || "India",

        pincode:
            data.pincode || "",

        openingDate:
            formatDateForInput(
                data.openingDate
            ),

        status:
            data.status || "Active",

        remarks:
            data.remarks || "",

    };

}


// =====================================================
// COMPONENT
// =====================================================

export default function DepartmentForm({

    defaultValues = null,

    loading = false,

    onSubmit,

    onCancel,

}) {

    const [
        form,
        setForm
    ] = useState(INITIAL_FORM);


    // =====================================================
    // EDIT MODE
    //
    // IMPORTANT:
    // Only _id is used as dependency.
    // We don't use [defaultValues].
    // This prevents maximum update depth.
    // =====================================================

    const departmentId =
        defaultValues?._id || null;


    useEffect(() => {

        if (!departmentId) {

            setForm({
                ...INITIAL_FORM,
            });

            return;

        }


        setForm(
            normalizeDepartment(
                defaultValues
            )
        );

    }, [departmentId]);


    // =====================================================
    // HANDLE INPUT CHANGE
    // =====================================================

    const handleChange = (event) => {

        const {
            name,
            value,
        } = event.target;


        let nextValue = value;


        // =================================================
        // GST
        // =================================================

        if (name === "gstNumber") {

            nextValue =
                value
                    .toUpperCase()
                    .replace(/\s/g, "")
                    .slice(0, 15);

        }


        // =================================================
        // PAN
        // =================================================

        if (name === "panNumber") {

            nextValue =
                value
                    .toUpperCase()
                    .replace(/\s/g, "")
                    .slice(0, 10);

        }


        // =================================================
        // PINCODE
        // =================================================

        if (name === "pincode") {

            nextValue =
                value
                    .replace(/\D/g, "")
                    .slice(0, 6);

        }


        // =================================================
        // PHONE
        // =================================================

        if (name === "phone") {

            nextValue =
                value
                    .replace(
                        /[^\d+\-\s()]/g,
                        ""
                    )
                    .slice(0, 20);

        }


        setForm((previous) => ({

            ...previous,

            [name]: nextValue,

        }));

    };


    // =====================================================
    // SUBMIT
    // =====================================================

    const handleSubmit = (event) => {

        event.preventDefault();


        if (loading) {
            return;
        }


        const departmentName =
            form.departmentName.trim();


        if (!departmentName) {
            return;
        }


        const payload = {

            ...form,

            departmentName,

            departmentType:
                form.departmentType,

            email:
                form.email.trim(),

            phone:
                form.phone.trim(),

            gstNumber:
                form.gstNumber.trim(),

            panNumber:
                form.panNumber.trim(),

            address:
                form.address.trim(),

            city:
                form.city.trim(),

            state:
                form.state.trim(),

            country:
                form.country.trim(),

            pincode:
                form.pincode.trim(),

            openingDate:
                form.openingDate || null,

            status:
                form.status || "Active",

            remarks:
                form.remarks.trim(),

        };


        if (
            typeof onSubmit ===
            "function"
        ) {

            onSubmit(payload);

        }

    };


    // =====================================================
    // CANCEL
    // =====================================================

    const handleCancel = () => {

        if (loading) {
            return;
        }


        if (
            typeof onCancel ===
            "function"
        ) {

            onCancel();

            return;

        }


        if (
            typeof window !==
            "undefined"
        ) {

            window.history.back();

        }

    };


    // =====================================================
    // MODE
    // =====================================================

    const isEdit =
        Boolean(departmentId);


    // =====================================================
    // COMMON INPUT CLASS
    // =====================================================

    const inputClass = `
        h-12
        w-full
        rounded-xl
        border
        border-slate-300
        bg-white
        px-4
        text-sm
        text-slate-800
        outline-none
        transition
        placeholder:text-slate-400
        focus:border-[#0D3B8E]
        focus:ring-4
        focus:ring-blue-100
        disabled:cursor-not-allowed
        disabled:bg-slate-50
    `;


    const textareaClass = `
        w-full
        resize-none
        rounded-xl
        border
        border-slate-300
        bg-white
        px-4
        py-3
        text-sm
        text-slate-800
        outline-none
        transition
        placeholder:text-slate-400
        focus:border-[#0D3B8E]
        focus:ring-4
        focus:ring-blue-100
        disabled:cursor-not-allowed
        disabled:bg-slate-50
    `;


    // =====================================================
    // UI
    // =====================================================

    return (

        <form
            onSubmit={handleSubmit}
            className="space-y-6"
        >

            {/* =================================================
                HEADER
            ================================================= */}

            <div
                className="
                    overflow-hidden
                    rounded-3xl
                    border
                    border-blue-900/10
                    bg-gradient-to-r
                    from-[#071A45]
                    via-[#123E91]
                    to-[#1F5ED8]
                    p-6
                    text-white
                    shadow-xl
                    shadow-[#071A45]/20
                    sm:p-8
                "
            >

                <div
                    className="
                        flex
                        flex-col
                        gap-5
                        lg:flex-row
                        lg:items-center
                        lg:justify-between
                    "
                >

                    <div>

                        <div
                            className="
                                inline-flex
                                items-center
                                gap-2
                                rounded-full
                                bg-white/15
                                px-4
                                py-1.5
                                text-xs
                                font-semibold
                                ring-1
                                ring-white/20
                            "
                        >

                            <Building2 size={15} />

                            Organization Management

                        </div>


                        <h1
                            className="
                                mt-4
                                text-2xl
                                font-bold
                                tracking-tight
                                sm:text-3xl
                            "
                        >

                            {isEdit
                                ? "Update Department"
                                : "Department Information"
                            }

                        </h1>


                        <p
                            className="
                                mt-2
                                max-w-2xl
                                text-sm
                                leading-6
                                text-blue-100
                            "
                        >

                            {isEdit
                                ? "Update department information and organizational details."
                                : "Create and manage your company departments, operational units, regional teams and corporate divisions."
                            }

                        </p>

                    </div>


                    <div
                        className="
                            inline-flex
                            w-fit
                            items-center
                            gap-2.5
                            rounded-full
                            bg-white/10
                            px-4
                            py-2.5
                            text-sm
                            font-semibold
                            ring-1
                            ring-white/20
                            backdrop-blur
                        "
                    >

                        <span
                            className={`
                                h-2.5
                                w-2.5
                                rounded-full

                                ${
                                    form.status ===
                                    "Active"

                                        ? "bg-emerald-400"

                                        : "bg-rose-400"
                                }
                            `}
                        />

                        {form.status}

                    </div>

                </div>

            </div>


            {/* =================================================
                BASIC INFORMATION
            ================================================= */}

            <section
                className="
                    overflow-hidden
                    rounded-3xl
                    border
                    border-slate-200
                    bg-white
                    shadow-sm
                "
            >

                <div
                    className="
                        flex
                        items-center
                        gap-3
                        border-b
                        border-slate-100
                        bg-slate-50/70
                        px-6
                        py-5
                        sm:px-8
                    "
                >

                    <div
                        className="
                            flex
                            h-11
                            w-11
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            bg-[#0D3B8E]
                            text-white
                        "
                    >

                        <Info size={20} />

                    </div>


                    <div>

                        <h2
                            className="
                                text-lg
                                font-bold
                                text-slate-800
                            "
                        >
                            Basic Information
                        </h2>


                        <p
                            className="
                                mt-0.5
                                text-sm
                                text-slate-500
                            "
                        >
                            Basic details about the department.
                        </p>

                    </div>

                </div>


                <div
                    className="
                        grid
                        grid-cols-1
                        gap-6
                        p-6
                        sm:p-8
                        lg:grid-cols-2
                    "
                >

                    {/* Department Name */}

                    <div>

                        <label
                            className="
                                mb-2
                                block
                                text-sm
                                font-semibold
                                text-slate-700
                            "
                        >

                            Department Name

                            <span
                                className="
                                    ml-1
                                    text-red-500
                                "
                            >
                                *
                            </span>

                        </label>


                        <input
                            type="text"
                            name="departmentName"
                            value={
                                form.departmentName
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="Enter Department Name"
                            required
                            disabled={loading}
                            className={
                                inputClass
                            }
                        />

                    </div>


                    {/* Department Type */}

                    <div>

                        <label
                            className="
                                mb-2
                                block
                                text-sm
                                font-semibold
                                text-slate-700
                            "
                        >
                            Department Type
                        </label>


                        <select
                            name="departmentType"
                            value={
                                form.departmentType
                            }
                            onChange={
                                handleChange
                            }
                            disabled={loading}
                            className={
                                inputClass
                            }
                        >

                            <option value="Main Department">
                                Main Department
                            </option>

                            <option value="Head Office">
                                Head Office
                            </option>

                            <option value="Regional Office">
                                Regional Office
                            </option>

                            <option value="Branch Office">
                                Branch Office
                            </option>

                            <option value="Site Office">
                                Site Office
                            </option>

                            <option value="Operational Unit">
                                Operational Unit
                            </option>

                        </select>

                    </div>

                </div>

            </section>


            {/* =================================================
                CONTACT INFORMATION
            ================================================= */}

            <section
                className="
                    overflow-hidden
                    rounded-3xl
                    border
                    border-slate-200
                    bg-white
                    shadow-sm
                "
            >

                <div
                    className="
                        flex
                        items-center
                        gap-3
                        border-b
                        border-slate-100
                        bg-slate-50/70
                        px-6
                        py-5
                        sm:px-8
                    "
                >

                    <div
                        className="
                            flex
                            h-11
                            w-11
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            bg-emerald-600
                            text-white
                        "
                    >

                        <Phone size={20} />

                    </div>


                    <div>

                        <h2
                            className="
                                text-lg
                                font-bold
                                text-slate-800
                            "
                        >
                            Contact Information
                        </h2>


                        <p
                            className="
                                mt-0.5
                                text-sm
                                text-slate-500
                            "
                        >
                            Official contact details of this department.
                        </p>

                    </div>

                </div>


                <div
                    className="
                        grid
                        grid-cols-1
                        gap-6
                        p-6
                        sm:p-8
                        lg:grid-cols-2
                    "
                >

                    {/* Email */}

                    <div>

                        <label
                            className="
                                mb-2
                                block
                                text-sm
                                font-semibold
                                text-slate-700
                            "
                        >
                            Email Address
                        </label>


                        <input
                            type="email"
                            name="email"
                            value={
                                form.email
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="department@company.com"
                            disabled={loading}
                            className={
                                inputClass
                            }
                        />

                    </div>


                    {/* Phone */}

                    <div>

                        <label
                            className="
                                mb-2
                                block
                                text-sm
                                font-semibold
                                text-slate-700
                            "
                        >
                            Contact Number
                        </label>


                        <input
                            type="text"
                            name="phone"
                            value={
                                form.phone
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="+91 XXXXX XXXXX"
                            disabled={loading}
                            className={
                                inputClass
                            }
                        />

                    </div>


                    {/* GST */}

                    <div>

                        <label
                            className="
                                mb-2
                                block
                                text-sm
                                font-semibold
                                text-slate-700
                            "
                        >
                            GST Number
                        </label>


                        <input
                            type="text"
                            name="gstNumber"
                            value={
                                form.gstNumber
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="23ABCDE1234F1Z5"
                            maxLength={15}
                            disabled={loading}
                            className={`${inputClass} uppercase`}
                        />

                    </div>


                    {/* PAN */}

                    <div>

                        <label
                            className="
                                mb-2
                                block
                                text-sm
                                font-semibold
                                text-slate-700
                            "
                        >
                            PAN Number
                        </label>


                        <input
                            type="text"
                            name="panNumber"
                            value={
                                form.panNumber
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="ABCDE1234F"
                            maxLength={10}
                            disabled={loading}
                            className={`${inputClass} uppercase`}
                        />

                    </div>

                </div>

            </section>


            {/* =================================================
                ADDRESS
            ================================================= */}

            <section
                className="
                    overflow-hidden
                    rounded-3xl
                    border
                    border-slate-200
                    bg-white
                    shadow-sm
                "
            >

                <div
                    className="
                        flex
                        items-center
                        gap-3
                        border-b
                        border-slate-100
                        bg-slate-50/70
                        px-6
                        py-5
                        sm:px-8
                    "
                >

                    <div
                        className="
                            flex
                            h-11
                            w-11
                            shrink-0
                            items-center
                            justify-center
                            rounded-xl
                            bg-orange-500
                            text-white
                        "
                    >

                        <MapPinned size={20} />

                    </div>


                    <div>

                        <h2
                            className="
                                text-lg
                                font-bold
                                text-slate-800
                            "
                        >
                            Address Information
                        </h2>


                        <p
                            className="
                                mt-0.5
                                text-sm
                                text-slate-500
                            "
                        >
                            Department location and geographical details.
                        </p>

                    </div>

                </div>


                <div
                    className="
                        space-y-6
                        p-6
                        sm:p-8
                    "
                >

                    {/* Address */}

                    <div>

                        <label
                            className="
                                mb-2
                                block
                                text-sm
                                font-semibold
                                text-slate-700
                            "
                        >
                            Complete Address
                        </label>


                        <textarea
                            rows={4}
                            name="address"
                            value={
                                form.address
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="Enter Complete Department Address..."
                            disabled={loading}
                            className={
                                textareaClass
                            }
                        />

                    </div>


                    <div
                        className="
                            grid
                            grid-cols-1
                            gap-6
                            md:grid-cols-2
                            xl:grid-cols-4
                        "
                    >

                        {/* City */}

                        <div>

                            <label
                                className="
                                    mb-2
                                    block
                                    text-sm
                                    font-semibold
                                    text-slate-700
                                "
                            >
                                City
                            </label>


                            <input
                                type="text"
                                name="city"
                                value={
                                    form.city
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="City"
                                disabled={loading}
                                className={
                                    inputClass
                                }
                            />

                        </div>


                        {/* State */}

                        <div>

                            <label
                                className="
                                    mb-2
                                    block
                                    text-sm
                                    font-semibold
                                    text-slate-700
                                "
                            >
                                State
                            </label>


                            <input
                                type="text"
                                name="state"
                                value={
                                    form.state
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="State"
                                disabled={loading}
                                className={
                                    inputClass
                                }
                            />

                        </div>


                        {/* Country */}

                        <div>

                            <label
                                className="
                                    mb-2
                                    block
                                    text-sm
                                    font-semibold
                                    text-slate-700
                                "
                            >
                                Country
                            </label>


                            <input
                                type="text"
                                name="country"
                                value={
                                    form.country
                                }
                                onChange={
                                    handleChange
                                }
                                disabled={loading}
                                className={
                                    inputClass
                                }
                            />

                        </div>


                        {/* Pincode */}

                        <div>

                            <label
                                className="
                                    mb-2
                                    block
                                    text-sm
                                    font-semibold
                                    text-slate-700
                                "
                            >
                                Pincode
                            </label>


                            <input
                                type="text"
                                name="pincode"
                                value={
                                    form.pincode
                                }
                                onChange={
                                    handleChange
                                }
                                inputMode="numeric"
                                maxLength={6}
                                placeholder="462011"
                                disabled={loading}
                                className={
                                    inputClass
                                }
                            />

                        </div>

                    </div>

                </div>

            </section>


            {/* =================================================
                ADDITIONAL INFORMATION
            ================================================= */}

            <section
                className="
                    overflow-hidden
                    rounded-3xl
                    border
                    border-slate-200
                    bg-white
                    shadow-sm
                "
            >

                <div
                    className="
                        border-b
                        border-slate-100
                        bg-slate-50/70
                        px-6
                        py-5
                        sm:px-8
                    "
                >

                    <h2
                        className="
                            text-lg
                            font-bold
                            text-slate-800
                        "
                    >
                        Additional Information
                    </h2>


                    <p
                        className="
                            mt-0.5
                            text-sm
                            text-slate-500
                        "
                    >
                        Status, opening date and internal remarks.
                    </p>

                </div>


                <div
                    className="
                        grid
                        grid-cols-1
                        gap-6
                        p-6
                        sm:p-8
                        lg:grid-cols-2
                    "
                >

                    {/* Opening Date */}

                    <div>

                        <label
                            className="
                                mb-2
                                block
                                text-sm
                                font-semibold
                                text-slate-700
                            "
                        >
                            Opening Date
                        </label>


                        <input
                            type="date"
                            name="openingDate"
                            value={
                                form.openingDate
                            }
                            onChange={
                                handleChange
                            }
                            disabled={loading}
                            className={
                                inputClass
                            }
                        />

                    </div>


                    {/* Status */}

                    <div>

                        <label
                            className="
                                mb-2
                                block
                                text-sm
                                font-semibold
                                text-slate-700
                            "
                        >
                            Status
                        </label>


                        <select
                            name="status"
                            value={
                                form.status
                            }
                            onChange={
                                handleChange
                            }
                            disabled={loading}
                            className={
                                inputClass
                            }
                        >

                            <option value="Active">
                                Active
                            </option>

                            <option value="Inactive">
                                Inactive
                            </option>

                        </select>

                    </div>


                    {/* Remarks */}

                    <div
                        className="
                            lg:col-span-2
                        "
                    >

                        <label
                            className="
                                mb-2
                                block
                                text-sm
                                font-semibold
                                text-slate-700
                            "
                        >
                            Remarks
                        </label>


                        <textarea
                            rows={4}
                            name="remarks"
                            value={
                                form.remarks
                            }
                            onChange={
                                handleChange
                            }
                            placeholder="Add any internal remarks..."
                            disabled={loading}
                            className={
                                textareaClass
                            }
                        />

                    </div>

                </div>

            </section>


            {/* =================================================
                ACTION BAR
            ================================================= */}

            <div
                className="
                    sticky
                    bottom-0
                    z-20
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white/95
                    shadow-[0_-8px_30px_rgba(15,23,42,0.06)]
                    backdrop-blur
                "
            >

                <div
                    className="
                        flex
                        flex-col
                        gap-4
                        px-5
                        py-4
                        sm:px-6
                        lg:flex-row
                        lg:items-center
                        lg:justify-between
                    "
                >

                    <div>

                        <h3
                            className="
                                text-sm
                                font-bold
                                text-slate-800
                            "
                        >

                            {isEdit
                                ? "Update Department?"
                                : "Ready to Save?"
                            }

                        </h3>


                        <p
                            className="
                                mt-0.5
                                text-xs
                                text-slate-500
                            "
                        >
                            Please verify the information before continuing.
                        </p>

                    </div>


                    <div
                        className="
                            flex
                            flex-col-reverse
                            gap-3
                            sm:flex-row
                        "
                    >

                        {/* Cancel */}

                        <button
                            type="button"
                            onClick={
                                handleCancel
                            }
                            disabled={loading}
                            className="
                                inline-flex
                                h-11
                                items-center
                                justify-center
                                gap-2
                                rounded-xl
                                border
                                border-slate-300
                                bg-white
                                px-5
                                text-sm
                                font-semibold
                                text-slate-700
                                transition
                                hover:bg-slate-50
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                            "
                        >

                            <XCircle size={17} />

                            Cancel

                        </button>


                        {/* Submit */}

                        <button
                            type="submit"
                            disabled={
                                loading ||
                                !form.departmentName.trim()
                            }
                            className="
                                inline-flex
                                h-11
                                items-center
                                justify-center
                                gap-2
                                rounded-xl
                                bg-[#0D3B8E]
                                px-6
                                text-sm
                                font-bold
                                text-white
                                shadow-lg
                                shadow-blue-900/15
                                transition
                                hover:bg-[#082F74]
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                            "
                        >

                            {loading ? (

                                <>
                                    <span
                                        className="
                                            h-4
                                            w-4
                                            animate-spin
                                            rounded-full
                                            border-2
                                            border-white/40
                                            border-t-white
                                        "
                                    />

                                    Saving...

                                </>

                            ) : (

                                <>
                                    <Save size={17} />

                                    {isEdit
                                        ? "Update Department"
                                        : "Save Department"
                                    }

                                </>

                            )}

                        </button>

                    </div>

                </div>

            </div>

        </form>

    );

}