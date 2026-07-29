"use client";

import { useEffect, useState } from "react";

import {
    getSalaryStructures,
    createSalaryStructure,
    updateSalaryStructure,
    deleteSalaryStructure,
} from "../services/salaryStructure.service";

import { getSalaryHeads } from "../services/salaryHead.service";

import { getClients } from "../services/client.service";

import { getSites } from "../services/clientSite.service";

export default function useSalaryStructures() {

    const emptyForm = {

        structureName: "",

        client: "",

        site: "",

        department: "",

        designation: "",

        remarks: "",

        salaryHeads: [

            {

                head: "",

                amount: 0,

            },

        ],

    };

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [editing, setEditing] = useState(null);

    const [structures, setStructures] = useState([]);

    const [salaryHeads, setSalaryHeads] = useState([]);

    const [clients, setClients] = useState([]);

    const [sites, setSites] = useState([]);

    const [form, setForm] = useState(emptyForm);
    const PER_PAGE = 10;

    const [page, setPage] = useState(1);
    const [limit] = useState(PER_PAGE);
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        loadInitialData(page);
    }, [page]);

    async function loadInitialData(currentPage = 1) {

        try {

            setLoading(true);

            const [
                structureRes,
                salaryHeadRes,
                clientRes,
            ] = await Promise.all([

                getSalaryStructures({
                    page: currentPage,
                    limit: PER_PAGE,
                }),

                getSalaryHeads(),

                getClients(),

            ]);

            setStructures(structureRes.data || []);

            setTotal(structureRes.total || 0);

            setTotalPages(structureRes.totalPages || 1);

            setPage(structureRes.page || 1);

            setSalaryHeads(salaryHeadRes.data || []);

            setClients(clientRes.data || []);

        } catch (err) {

            console.error(err);

        } finally {

            setLoading(false);

        }

    }

    async function loadSites(clientId) {

        if (!clientId) {

            setSites([]);

            return;

        }

        try {

            const res = await getSites(clientId);

            setSites(res.data || []);

        }

        catch (err) {

            console.error(err);

        }

    }

    function addSalaryHead() {

        setForm(prev => ({

            ...prev,

            salaryHeads: [

                ...prev.salaryHeads,

                {

                    head: "",

                    amount: 0,

                },

            ],

        }));

    }

    function removeSalaryHead(index) {

        setForm(prev => ({

            ...prev,

            salaryHeads: prev.salaryHeads.filter((_, i) => i !== index),

        }));

    }

    function updateSalaryHead(index, field, value) {

        const rows = [...form.salaryHeads];

        rows[index][field] = value;

        if (field === "head") {

            const selected = salaryHeads.find(x => x._id === value);

            if (selected) {

                rows[index].amount = selected.defaultAmount || 0;

            }

        }

        setForm({

            ...form,

            salaryHeads: rows,

        });

    }

    async function saveStructure() {

        try {

            setSaving(true);

            if (!form.structureName) {

                alert("Structure Name is required");

                return;

            }

            if (!form.client) {

                alert("Client is required");

                return;

            }

            if (!form.site) {

                alert("Site is required");

                return;

            }

            if (editing) {

                await updateSalaryStructure(editing, form);

            }

            else {

                await createSalaryStructure(form);

            }

            setForm(emptyForm);

            setEditing(null);

            setSites([]);

            await loadInitialData(page);

        }

        catch (err) {

            alert(err.response?.data?.message || err.message);

        }

        finally {

            setSaving(false);

        }

    }

    async function editStructure(item) {

        setEditing(item._id);

        if (item.client?._id) {

            await loadSites(item.client._id);

        }

        setForm({

            structureName: item.structureName,

            client: item.client?._id || "",

            site: item.site?._id || "",

            department: item.department || "",

            designation: item.designation || "",

            remarks: item.remarks || "",

            salaryHeads: item.salaryHeads.map(head => ({

                head: head.head?._id,

                amount: head.amount,

            })),

        });

        window.scrollTo({

            top: 0,

            behavior: "smooth",

        });

    }

    async function removeStructure(id) {

        if (!confirm("Delete Salary Structure?")) return;

        await deleteSalaryStructure(id);

        await loadInitialData(page);

    }
    function changePage(newPage) {

        if (newPage < 1 || newPage > totalPages) return;

        setPage(newPage);

    }
    const grossSalary = form.salaryHeads.reduce((total, row) => {

        const head = salaryHeads.find(x => x._id === row.head);

        if (!head) return total;

        return head.headType === "Earning"

            ? total + Number(row.amount || 0)

            : total;

    }, 0);

    const employerContribution = form.salaryHeads.reduce((total, row) => {

        const head = salaryHeads.find(x => x._id === row.head);

        if (!head) return total;

        return head.headType === "Employer Contribution"

            ? total + Number(row.amount || 0)

            : total;

    }, 0);

    const monthlyCTC = grossSalary + employerContribution;

    const annualCTC = monthlyCTC * 12;

    return {

        loading,

        saving,

        editing,

        structures,

        salaryHeads,

        clients,

        sites,

        form,

        setForm,

        loadSites,

        addSalaryHead,

        removeSalaryHead,

        updateSalaryHead,

        saveStructure,

        editStructure,

        deleteStructure: removeStructure,

        grossSalary,

        monthlyCTC,

        annualCTC,
        page,

        total,

        totalPages,

        limit,

        changePage,

    };

}