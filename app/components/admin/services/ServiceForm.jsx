"use client";

import { useEffect, useMemo, useState } from "react";
import {
    BriefcaseBusiness,
    Building2,
    Calculator,
    CheckCircle2,
    ChevronDown,
    ClipboardCheck,
    Factory,
    FileCheck2,
    GraduationCap,
    HeartPulse,
    House,
    Landmark,
    LockKeyhole,
    Megaphone,
    PackageCheck,
    Presentation,
    Search,
    ShieldCheck,
    Truck,
    UserCheck,
    Users,
    Wrench,
    X,
    Save,
    Layers3,
} from "lucide-react";

const ICON_OPTIONS = [
    {
        name: "Users",
        label: "Users",
        icon: Users,
        category: "People",
    },
    {
        name: "UserCheck",
        label: "User Check",
        icon: UserCheck,
        category: "People",
    },
    {
        name: "BriefcaseBusiness",
        label: "Business",
        icon: BriefcaseBusiness,
        category: "Business",
    },
    {
        name: "Building2",
        label: "Building",
        icon: Building2,
        category: "Business",
    },
    {
        name: "Landmark",
        label: "Government",
        icon: Landmark,
        category: "Business",
    },
    {
        name: "Factory",
        label: "Factory",
        icon: Factory,
        category: "Industry",
    },
    {
        name: "Truck",
        label: "Logistics",
        icon: Truck,
        category: "Industry",
    },
    {
        name: "PackageCheck",
        label: "Operations",
        icon: PackageCheck,
        category: "Industry",
    },
    {
        name: "ShieldCheck",
        label: "Security",
        icon: ShieldCheck,
        category: "Security",
    },
    {
        name: "LockKeyhole",
        label: "Protection",
        icon: LockKeyhole,
        category: "Security",
    },
    {
        name: "FileCheck2",
        label: "Compliance",
        icon: FileCheck2,
        category: "Compliance",
    },
    {
        name: "ClipboardCheck",
        label: "Verification",
        icon: ClipboardCheck,
        category: "Compliance",
    },
    {
        name: "GraduationCap",
        label: "Training",
        icon: GraduationCap,
        category: "Education",
    },
    {
        name: "Presentation",
        label: "Consulting",
        icon: Presentation,
        category: "Education",
    },
    {
        name: "HeartPulse",
        label: "Healthcare",
        icon: HeartPulse,
        category: "Industry",
    },
    {
        name: "House",
        label: "Facility",
        icon: House,
        category: "Facility",
    },
    {
        name: "Wrench",
        label: "Maintenance",
        icon: Wrench,
        category: "Facility",
    },
    {
        name: "Calculator",
        label: "Payroll",
        icon: Calculator,
        category: "Finance",
    },
    {
        name: "Megaphone",
        label: "Communication",
        icon: Megaphone,
        category: "Business",
    },
    {
        name: "Layers3",
        label: "Management",
        icon: Layers3,
        category: "Business",
    },
];

export default function ServiceForm({
    loading = false,
    defaultValues = null,
    onSubmit,
}) {
    const [form, setForm] = useState({
        name: "",
        slug: "",
        shortDescription: "",
        description: "",
        icon: "Users",
        sortOrder: 0,
        status: "Active",
    });

    const [iconSearch, setIconSearch] = useState("");
    const [iconOpen, setIconOpen] = useState(false);

    /* =========================================================
       LOAD EDIT DATA
    ========================================================= */

    useEffect(() => {
        if (defaultValues) {
            setForm({
                name: defaultValues.name || "",
                slug: defaultValues.slug || "",
                shortDescription:
                    defaultValues.shortDescription || "",
                description: defaultValues.description || "",
                icon: defaultValues.icon || "Users",
                sortOrder: defaultValues.sortOrder ?? 0,
                status: defaultValues.status || "Active",
            });
        } else {
            setForm({
                name: "",
                slug: "",
                shortDescription: "",
                description: "",
                icon: "Users",
                sortOrder: 0,
                status: "Active",
            });
        }
    }, [defaultValues]);

    /* =========================================================
       CURRENT ICON
    ========================================================= */

    const selectedIcon = useMemo(() => {
        return (
            ICON_OPTIONS.find(
                (item) => item.name === form.icon
            ) || ICON_OPTIONS[0]
        );
    }, [form.icon]);

    const SelectedIcon = selectedIcon.icon;

    /* =========================================================
       FILTER ICONS
    ========================================================= */

    const filteredIcons = useMemo(() => {
        const search = iconSearch.trim().toLowerCase();

        if (!search) {
            return ICON_OPTIONS;
        }

        return ICON_OPTIONS.filter(
            (item) =>
                item.name.toLowerCase().includes(search) ||
                item.label.toLowerCase().includes(search) ||
                item.category.toLowerCase().includes(search)
        );
    }, [iconSearch]);

    /* =========================================================
       CHANGE
    ========================================================= */

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (name === "name" && !defaultValues) {
            const slug = value
                .toLowerCase()
                .trim()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-+|-+$/g, "");

            setForm((prev) => ({
                ...prev,
                name: value,
                slug,
            }));
        }
    };

    /* =========================================================
       ICON SELECT
    ========================================================= */

    const handleIconSelect = (iconName) => {
        setForm((prev) => ({
            ...prev,
            icon: iconName,
        }));

        setIconOpen(false);
        setIconSearch("");
    };

    /* =========================================================
       SUBMIT
    ========================================================= */

    const handleSubmit = (e) => {
        e.preventDefault();

        onSubmit({
            ...form,
            sortOrder: Number(form.sortOrder) || 0,
        });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="
                overflow-hidden
                rounded-3xl
                border
                border-slate-200
                bg-white
                shadow-[0_4px_24px_rgba(15,23,42,0.05)]
            "
        >
            {/* =====================================================
                HEADER
            ===================================================== */}

            <div
                className="
                    border-b
                    border-slate-100
                    bg-gradient-to-r
                    from-slate-50
                    to-white
                    px-6
                    py-5
                "
            >
                <div className="flex items-center gap-3">
                    <div
                        className="
                            flex
                            h-11
                            w-11
                            items-center
                            justify-center
                            rounded-xl
                            bg-[#0D3B8E]/10
                        "
                    >
                        <Layers3
                            className="h-5 w-5 text-[#0D3B8E]"
                            strokeWidth={2}
                        />
                    </div>

                    <div>
                        <h2 className="text-base font-bold text-slate-900">
                            {defaultValues
                                ? "Update Service"
                                : "Create New Service"}
                        </h2>

                        <p className="mt-0.5 text-xs text-slate-500">
                            Add service information for your corporate
                            website.
                        </p>
                    </div>
                </div>
            </div>

            {/* =====================================================
                BODY
            ===================================================== */}

            <div className="p-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

                    {/* =================================================
                        LEFT
                    ================================================= */}

                    <div className="space-y-6 lg:col-span-2">

                        {/* SERVICE NAME */}

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Service Name
                                <span className="ml-1 text-red-500">
                                    *
                                </span>
                            </label>

                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                                placeholder="e.g. Contract Staffing"
                                className="
                                    h-12
                                    w-full
                                    rounded-xl
                                    border
                                    border-slate-200
                                    bg-white
                                    px-4
                                    text-sm
                                    text-slate-800
                                    outline-none
                                    transition
                                    placeholder:text-slate-400
                                    focus:border-[#0D3B8E]
                                    focus:ring-4
                                    focus:ring-[#0D3B8E]/10
                                "
                            />
                        </div>

                        {/* SLUG */}

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Slug
                            </label>

                            <input
                                type="text"
                                name="slug"
                                value={form.slug}
                                onChange={handleChange}
                                placeholder="contract-staffing"
                                className="
                                    h-12
                                    w-full
                                    rounded-xl
                                    border
                                    border-slate-200
                                    bg-white
                                    px-4
                                    text-sm
                                    text-slate-800
                                    outline-none
                                    transition
                                    placeholder:text-slate-400
                                    focus:border-[#0D3B8E]
                                    focus:ring-4
                                    focus:ring-[#0D3B8E]/10
                                "
                            />

                            <p className="mt-1.5 text-xs text-slate-400">
                                Automatically generated from the service
                                name.
                            </p>
                        </div>

                        {/* SHORT DESCRIPTION */}

                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <label className="text-sm font-semibold text-slate-700">
                                    Short Description
                                </label>

                                <span className="text-xs text-slate-400">
                                    {form.shortDescription.length}/180
                                </span>
                            </div>

                            <textarea
                                name="shortDescription"
                                value={form.shortDescription}
                                onChange={handleChange}
                                maxLength={180}
                                rows={3}
                                placeholder="Brief description shown on service cards..."
                                className="
                                    w-full
                                    resize-none
                                    rounded-xl
                                    border
                                    border-slate-200
                                    px-4
                                    py-3
                                    text-sm
                                    leading-6
                                    text-slate-800
                                    outline-none
                                    transition
                                    placeholder:text-slate-400
                                    focus:border-[#0D3B8E]
                                    focus:ring-4
                                    focus:ring-[#0D3B8E]/10
                                "
                            />
                        </div>

                        {/* DESCRIPTION */}

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Full Description
                            </label>

                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                rows={8}
                                placeholder="Write complete information about this service..."
                                className="
                                    w-full
                                    resize-y
                                    rounded-xl
                                    border
                                    border-slate-200
                                    px-4
                                    py-3
                                    text-sm
                                    leading-6
                                    text-slate-800
                                    outline-none
                                    transition
                                    placeholder:text-slate-400
                                    focus:border-[#0D3B8E]
                                    focus:ring-4
                                    focus:ring-[#0D3B8E]/10
                                "
                            />
                        </div>
                    </div>

                    {/* =================================================
                        RIGHT
                    ================================================= */}

                    <div className="space-y-6">

                        {/* =================================================
                            ICON SELECTOR
                        ================================================= */}

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Service Icon
                                <span className="ml-1 text-red-500">
                                    *
                                </span>
                            </label>

                            <div className="relative">

                                {/* SELECTED ICON */}

                                <button
                                    type="button"
                                    onClick={() =>
                                        setIconOpen(
                                            (prev) => !prev
                                        )
                                    }
                                    className="
                                        flex
                                        h-16
                                        w-full
                                        items-center
                                        justify-between
                                        rounded-xl
                                        border
                                        border-slate-200
                                        bg-white
                                        px-4
                                        transition
                                        hover:border-[#0D3B8E]/40
                                        focus:outline-none
                                    "
                                >
                                    <div className="flex items-center gap-3">

                                        <div
                                            className="
                                                flex
                                                h-10
                                                w-10
                                                items-center
                                                justify-center
                                                rounded-xl
                                                bg-[#0D3B8E]/10
                                            "
                                        >
                                            <SelectedIcon
                                                className="h-5 w-5 text-[#0D3B8E]"
                                                strokeWidth={2}
                                            />
                                        </div>

                                        <div className="text-left">
                                            <p className="text-sm font-semibold text-slate-800">
                                                {selectedIcon.label}
                                            </p>

                                            <p className="text-xs text-slate-400">
                                                {selectedIcon.name}
                                            </p>
                                        </div>

                                    </div>

                                    <ChevronDown
                                        className={`
                                            h-4
                                            w-4
                                            text-slate-400
                                            transition-transform
                                            ${
                                                iconOpen
                                                    ? "rotate-180"
                                                    : ""
                                            }
                                        `}
                                    />
                                </button>

                                {/* DROPDOWN */}

                                {iconOpen && (
                                    <div
                                        className="
                                            absolute
                                            left-0
                                            right-0
                                            top-[72px]
                                            z-50
                                            overflow-hidden
                                            rounded-2xl
                                            border
                                            border-slate-200
                                            bg-white
                                            shadow-2xl
                                        "
                                    >

                                        {/* SEARCH */}

                                        <div className="border-b border-slate-100 p-3">
                                            <div className="relative">
                                                <Search
                                                    className="
                                                        absolute
                                                        left-3
                                                        top-1/2
                                                        h-4
                                                        w-4
                                                        -translate-y-1/2
                                                        text-slate-400
                                                    "
                                                />

                                                <input
                                                    type="text"
                                                    value={iconSearch}
                                                    onChange={(e) =>
                                                        setIconSearch(
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Search icon..."
                                                    autoFocus
                                                    className="
                                                        h-10
                                                        w-full
                                                        rounded-lg
                                                        border
                                                        border-slate-200
                                                        pl-9
                                                        pr-3
                                                        text-sm
                                                        outline-none
                                                        focus:border-[#0D3B8E]
                                                    "
                                                />
                                            </div>
                                        </div>

                                        {/* ICON LIST */}

                                        <div className="max-h-72 overflow-y-auto p-2">

                                            {filteredIcons.length ===
                                            0 ? (
                                                <div className="px-4 py-8 text-center">
                                                    <p className="text-sm font-medium text-slate-600">
                                                        No icon found
                                                    </p>

                                                    <p className="mt-1 text-xs text-slate-400">
                                                        Try another search
                                                        term.
                                                    </p>
                                                </div>
                                            ) : (
                                                <div className="grid grid-cols-3 gap-1.5">
                                                    {filteredIcons.map(
                                                        (item) => {
                                                            const Icon =
                                                                item.icon;

                                                            const active =
                                                                form.icon ===
                                                                item.name;

                                                            return (
                                                                <button
                                                                    key={
                                                                        item.name
                                                                    }
                                                                    type="button"
                                                                    onClick={() =>
                                                                        handleIconSelect(
                                                                            item.name
                                                                        )
                                                                    }
                                                                    title={
                                                                        item.label
                                                                    }
                                                                    className={`
                                                                        flex
                                                                        flex-col
                                                                        items-center
                                                                        gap-1.5
                                                                        rounded-xl
                                                                        p-3
                                                                        transition
                                                                        ${
                                                                            active
                                                                                ? "bg-[#0D3B8E]/10 text-[#0D3B8E]"
                                                                                : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                                                                        }
                                                                    `}
                                                                >
                                                                    <Icon
                                                                        className="h-5 w-5"
                                                                        strokeWidth={
                                                                            2
                                                                        }
                                                                    />

                                                                    <span className="w-full truncate text-[10px] font-medium">
                                                                        {
                                                                            item.label
                                                                        }
                                                                    </span>
                                                                </button>
                                                            );
                                                        }
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <p className="mt-1.5 text-xs text-slate-400">
                                Select an icon that represents this service.
                            </p>
                        </div>

                        {/* =================================================
                            ICON PREVIEW
                        ================================================= */}

                        <div
                            className="
                                rounded-2xl
                                border
                                border-slate-200
                                bg-slate-50
                                p-5
                            "
                        >
                            <div className="mb-4 flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-semibold text-slate-800">
                                        Icon Preview
                                    </p>

                                    <p className="mt-0.5 text-xs text-slate-400">
                                        Public website appearance
                                    </p>
                                </div>

                                <CheckCircle2
                                    className="h-5 w-5 text-emerald-500"
                                    strokeWidth={2}
                                />
                            </div>

                            <div className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm">

                                <div
                                    className="
                                        flex
                                        h-14
                                        w-14
                                        shrink-0
                                        items-center
                                        justify-center
                                        rounded-2xl
                                        bg-[#0D3B8E]
                                    "
                                >
                                    <SelectedIcon
                                        className="h-7 w-7 text-white"
                                        strokeWidth={1.8}
                                    />
                                </div>

                                <div className="min-w-0">
                                    <p className="truncate text-sm font-bold text-slate-800">
                                        {form.name ||
                                            "Your Service Name"}
                                    </p>

                                    <p className="mt-1 text-xs text-slate-400">
                                        {selectedIcon.name}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* =================================================
                            DISPLAY ORDER
                        ================================================= */}

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Display Order
                            </label>

                            <input
                                type="number"
                                name="sortOrder"
                                value={form.sortOrder}
                                onChange={handleChange}
                                min="0"
                                className="
                                    h-12
                                    w-full
                                    rounded-xl
                                    border
                                    border-slate-200
                                    px-4
                                    text-sm
                                    outline-none
                                    focus:border-[#0D3B8E]
                                    focus:ring-4
                                    focus:ring-[#0D3B8E]/10
                                "
                            />

                            <p className="mt-1.5 text-xs text-slate-400">
                                Lower numbers appear first.
                            </p>
                        </div>

                        {/* =================================================
                            STATUS
                        ================================================= */}

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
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
                                    border-slate-200
                                    bg-white
                                    px-4
                                    text-sm
                                    outline-none
                                    focus:border-[#0D3B8E]
                                    focus:ring-4
                                    focus:ring-[#0D3B8E]/10
                                "
                            >
                                <option value="Active">
                                    Active
                                </option>

                                <option value="Inactive">
                                    Inactive
                                </option>
                            </select>
                        </div>

                        {/* INFO */}

                        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
                            <p className="text-xs font-semibold text-blue-900">
                                Service publishing
                            </p>

                            <p className="mt-1.5 text-xs leading-5 text-blue-700">
                                Active services can be displayed on the
                                public website. Inactive services remain
                                available in the admin panel but can be
                                hidden from visitors.
                            </p>
                        </div>
                    </div>
                </div>

                {/* =====================================================
                    FOOTER
                ===================================================== */}

                <div
                    className="
                        mt-8
                        flex
                        flex-col-reverse
                        gap-3
                        border-t
                        border-slate-100
                        pt-5
                        sm:flex-row
                        sm:items-center
                        sm:justify-end
                    "
                >
                    <button
                        type="button"
                        disabled={loading}
                        onClick={() =>
                            window.history.back()
                        }
                        className="
                            rounded-xl
                            border
                            border-slate-200
                            bg-white
                            px-5
                            py-2.5
                            text-sm
                            font-semibold
                            text-slate-600
                            transition
                            hover:bg-slate-50
                            disabled:opacity-50
                        "
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="
                            inline-flex
                            items-center
                            justify-center
                            gap-2
                            rounded-xl
                            bg-[#0D3B8E]
                            px-6
                            py-2.5
                            text-sm
                            font-semibold
                            text-white
                            shadow-sm
                            transition
                            hover:bg-[#092d70]
                            disabled:cursor-not-allowed
                            disabled:opacity-60
                        "
                    >
                        <Save className="h-4 w-4" />

                        {loading
                            ? "Saving..."
                            : defaultValues
                                ? "Update Service"
                                : "Create Service"}
                    </button>
                </div>
            </div>
        </form>
    );
}