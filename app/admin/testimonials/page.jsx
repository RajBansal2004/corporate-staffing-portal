"use client";

import { useEffect, useState } from "react";
import {
    Plus,
    MessageSquareQuote,
} from "lucide-react";


import {
    getTestimonials,
    getTestimonialFilters,
    exportTestimonials,
    deleteTestimonial
} from "../../services/testimonial.service";
import TestimonialFilters from "../../components/admin/testimonial/TestimonialFilters";
import TestimonialTable from "../../components/admin/testimonial/TestimonialTable";
import PageHeader from "../../components/admin/common/PageHeader";
import ViewTestimonialModal from "../../components/admin/testimonial/ViewTestimonialModal";
import { toast } from "sonner";
import DeleteTestimonialModal from "../../components/admin/testimonial/DeleteTestimonialModal";
export default function TestimonialPage() {

    const [loading, setLoading] = useState(true);

    const [testimonials, setTestimonials] = useState([]);
    const [viewOpen, setViewOpen] = useState(false);
    const [selectedTestimonial, setSelectedTestimonial] = useState(null);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 1,
    });

    const [filterOptions, setFilterOptions] = useState({
        ratings: [],
        statuses: [],
        featured: [],
    });

    const [filters, setFilters] = useState({
        page: 1,
        limit: 10,
        search: "",
        status: "",
        rating: "",
        featured: "",
    });

    useEffect(() => {
        loadTestimonials();
    }, [filters]);

    useEffect(() => {
        loadFilters();
    }, []);

    async function loadTestimonials() {
        try {

            setLoading(true);

            const res = await getTestimonials(filters);

            if (res.success) {
                setTestimonials(res.data || []);
                setPagination(res.pagination);
            }

        } finally {
            setLoading(false);
        }
    }

    async function loadFilters() {

        const res = await getTestimonialFilters();

        if (res.success) {
            setFilterOptions(res.data);
        }

    }

    function handleChange(key, value) {

        setFilters((prev) => ({
            ...prev,
            page: 1,
            [key]: value,
        }));

    }

    function handleReset() {

        setFilters({
            page: 1,
            limit: 10,
            search: "",
            status: "",
            rating: "",
            featured: "",
        });

    }

    function handlePageChange(page) {

        setFilters((prev) => ({
            ...prev,
            page,
        }));

    }
    function handleView(testimonial) {
        setSelectedTestimonial(testimonial);
        setViewOpen(true);
    }
    function handleDelete(testimonial) {
        setSelectedTestimonial(testimonial);
        setDeleteOpen(true);
    }
    async function confirmDelete() {
        try {
            const res = await deleteTestimonial(selectedTestimonial._id);

            if (res.success) {
                toast.success("Testimonial deleted successfully.");

                setDeleteOpen(false);
                setSelectedTestimonial(null);

                loadTestimonials();
            }
        } catch (error) {
            toast.error(
                error?.response?.data?.message ||
                "Failed to delete testimonial."
            );
        }
    }
    async function handleExport() {
        await exportTestimonials(filters);
    }

    return (
        <div className="space-y-6">

            <PageHeader
                title="Testimonials"
                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },
                    {
                        label: "Website Management",
                    },
                    {
                        label: "Testimonials",
                    },
                ]}
                buttonText="Create Testimonial"
                buttonLink="/admin/testimonials/create"
            />

            {/* Filters */}

            <TestimonialFilters
                filters={filters}
                filterOptions={filterOptions}
                onChange={handleChange}
                onReset={handleReset}
            />

            {/* Table */}

            <TestimonialTable
                testimonials={testimonials}
                pagination={pagination}
                loading={loading}
                onPageChange={handlePageChange}
                onView={handleView}
                onDelete={handleDelete}
            />
            <ViewTestimonialModal
                open={viewOpen}
                testimonial={selectedTestimonial}
                onClose={() => {
                    setViewOpen(false);
                    setSelectedTestimonial(null);
                }}
            />

            <DeleteTestimonialModal
                open={deleteOpen}
                testimonial={selectedTestimonial}
                onClose={() => {
                    setDeleteOpen(false);
                    setSelectedTestimonial(null);
                }}
                onConfirm={confirmDelete}
            />

        </div>
    );
}