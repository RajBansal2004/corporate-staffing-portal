"use client";

import { useEffect, useState } from "react";

import {
    getSalaryHeads,
    createSalaryHead,
    updateSalaryHead,
    deleteSalaryHead,
} from "../services/salaryHead.service";

const initialForm = {
    headName: "",
    headType: "Earning",
    calculationType: "Fixed",
    calculationValue: 0,
    taxable: true,
    sortOrder: 1,
    status: "Active",
};

export default function useSalaryHeads() {

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [salaryHeads, setSalaryHeads] = useState([]);

    const [editing, setEditing] = useState(null);

    const [form, setForm] = useState(initialForm);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);

    const PER_PAGE = 10;

    useEffect(() => {
        loadSalaryHeads(currentPage);
    }, [currentPage]);

    async function loadSalaryHeads(page = 1) {

        try {

            setLoading(true);

            const res = await getSalaryHeads({
                page,
                limit: PER_PAGE,
            });

            setSalaryHeads(res.data);
            setTotalPages(res.totalPages);
            setTotalRecords(res.total);
            setCurrentPage(res.page);

        } catch (err) {

            console.error(err);

        } finally {

            setLoading(false);

        }

    }

    async function saveSalaryHead() {

        try {

            if (!form.headName.trim()) {

                alert("Head Name is required");

                return;

            }

            setSaving(true);

            if (editing) {

                await updateSalaryHead(editing, form);

            } else {

                await createSalaryHead(form);

            }

            resetForm();

            await loadSalaryHeads();

        } catch (err) {

            alert(err.response?.data?.message || err.message);

        } finally {

            setSaving(false);

        }

    }

    function editSalaryHead(item) {

        setEditing(item._id);

        setForm({

            headName: item.headName || "",
            headType: item.headType || "Earning",
            calculationType: item.calculationType || "Fixed",
            calculationValue: item.calculationValue || 0,
            taxable: item.taxable,
            sortOrder: item.sortOrder || 1,
            status: item.status || "Active",

        });

        window.scrollTo({

            top: 0,
            behavior: "smooth",

        });

    }

    async function removeSalaryHead(id) {

        if (!confirm("Delete Salary Head?")) return;

        try {

            await deleteSalaryHead(id);

            await loadSalaryHeads();

        } catch (err) {

            alert(err.response?.data?.message || err.message);

        }

    }

    function resetForm() {

        setEditing(null);

        setForm(initialForm);

    }

    return {

        loading,

        saving,

        editing,


        salaryHeads,

        form,
        setEditing,
        setForm,

        saveSalaryHead,

        editSalaryHead,

        deleteSalaryHead: removeSalaryHead,

        resetForm,
        currentPage,
        totalPages,
        totalRecords,
        PER_PAGE,
        setCurrentPage,
    };

}