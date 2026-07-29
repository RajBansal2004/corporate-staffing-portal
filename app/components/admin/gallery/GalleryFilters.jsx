"use client";

import { Search, X } from "lucide-react";

const categories = [
    "Corporate Event",
    "Training Program",
    "Site Deployment",
    "Award Function",
    "Recruitment Drive",
    "Security Services",
    "Housekeeping",
    "Facility Management",
    "Other",
];

export default function GalleryFilters({
    filters,
    setFilters,
}) {

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFilters((prev) => ({
            ...prev,
            [name]: value,
        }));

    };

    const clearFilters = () => {

        setFilters({
            search: "",
            category: "",
            mediaType: "",
            status: "",
            featured: "",
        });

    };

    return (

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-12 xl:items-center">

                {/* Search */}

                <div className="relative xl:col-span-4">

                    <Search
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="text"
                        name="search"
                        value={filters.search}
                        onChange={handleChange}
                        placeholder="Search by title or description..."
                        className="
                            h-12
                            w-full
                            rounded-xl
                            border
                            border-gray-200
                            bg-white
                            py-3
                            pl-11
                            pr-4
                            text-sm
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-4
                            focus:ring-blue-100
                        "
                    />

                </div>

                {/* Category */}

                <div className="xl:col-span-2">

                    <select
                        name="category"
                        value={filters.category}
                        onChange={handleChange}
                        className="
                            h-12
                            w-full
                            rounded-xl
                            border
                            border-gray-200
                            bg-white
                            px-4
                            text-sm
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-4
                            focus:ring-blue-100
                        "
                    >

                        <option value="">
                            All Categories
                        </option>

                        {categories.map((category) => (

                            <option
                                key={category}
                                value={category}
                            >
                                {category}
                            </option>

                        ))}

                    </select>

                </div>

                {/* Media */}

                <div className="xl:col-span-1">

                    <select
                        name="mediaType"
                        value={filters.mediaType}
                        onChange={handleChange}
                        className="
                            h-12
                            w-full
                            rounded-xl
                            border
                            border-gray-200
                            bg-white
                            px-4
                            text-sm
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-4
                            focus:ring-blue-100
                        "
                    >

                        <option value="">
                            Media
                        </option>

                        <option value="Image">
                            Image
                        </option>

                        <option value="Video">
                            Video
                        </option>

                    </select>

                </div>

                {/* Status */}

                <div className="xl:col-span-1">

                    <select
                        name="status"
                        value={filters.status}
                        onChange={handleChange}
                        className="
                            h-12
                            w-full
                            rounded-xl
                            border
                            border-gray-200
                            bg-white
                            px-4
                            text-sm
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-4
                            focus:ring-blue-100
                        "
                    >

                        <option value="">
                            Status
                        </option>

                        <option value="Active">
                            Active
                        </option>

                        <option value="Inactive">
                            Inactive
                        </option>

                    </select>

                </div>

                {/* Featured */}

                <div className="xl:col-span-2">

                    <select
                        name="featured"
                        value={filters.featured}
                        onChange={handleChange}
                        className="
                            h-12
                            w-full
                            rounded-xl
                            border
                            border-gray-200
                            bg-white
                            px-4
                            text-sm
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-4
                            focus:ring-blue-100
                        "
                    >

                        <option value="">
                            All Gallery
                        </option>

                        <option value="true">
                            Featured
                        </option>

                        <option value="false">
                            Normal
                        </option>

                    </select>

                </div>

                {/* Button */}

                <div className="xl:col-span-2 flex xl:justify-end">

                    <button
                        type="button"
                        onClick={clearFilters}
                        className="
                            flex
                            h-12
                            w-full
                            items-center
                            justify-center
                            gap-2
                            rounded-xl
                            border
                            border-red-200
                            bg-red-50
                            px-5
                            text-sm
                            font-medium
                            text-red-600
                            transition-all
                            hover:border-red-500
                            hover:bg-red-600
                            hover:text-white
                            xl:w-auto
                        "
                    >

                        <X size={16} />

                        Clear Filters

                    </button>

                </div>

            </div>

        </div>

    );

}