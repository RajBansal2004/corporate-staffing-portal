"use client";

import { useEffect, useMemo, useState } from "react";
import { X, Search, UserCheck } from "lucide-react";

import { getEmployees } from "../../../services/employee.service";

export default function AssignRecruiterModal({

    open,

    onClose,

    onSubmit,

    loading,

    requirement,

}) {

    const [employees, setEmployees] = useState([]);

    const [search, setSearch] = useState("");

    const [selected, setSelected] = useState("");

    const [loadingEmployees, setLoadingEmployees] = useState(false);

    useEffect(() => {

        if (!open) return;

        loadEmployees();

    }, [open]);

    useEffect(() => {

        if (requirement?.assignedRecruiter?._id) {

            setSelected(

                requirement.assignedRecruiter._id

            );

        } else {

            setSelected("");

        }

    }, [requirement]);

    async function loadEmployees() {

        try {

            setLoadingEmployees(true);

            const res = await getEmployees(

                1,

                500

            );

            setEmployees(res.data || []);

        } finally {

            setLoadingEmployees(false);

        }

    }

    const filtered = useMemo(() => {

        const keyword = search.toLowerCase();

        return employees.filter(emp => {

            return (

                emp.user?.name

                    ?.toLowerCase()

                    .includes(keyword)

                ||

                emp.employeeCode

                    ?.toLowerCase()

                    .includes(keyword)

                ||

                emp.department

                    ?.toLowerCase()

                    .includes(keyword)

            );

        });

    }, [employees, search]);

    function handleSubmit(e) {

        e.preventDefault();

        if (!selected) return;

        onSubmit(selected);

    }

    if (!open) return null;

    return (

        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">

            <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl">

                {/* Header */}

                <div className="flex items-center justify-between border-b px-6 py-5">

                    <div>

                        <h2 className="text-2xl font-bold text-[#0D3B8E]">

                            Assign Recruiter

                        </h2>

                        <p className="mt-1 text-sm text-slate-500">

                            Select recruiter for this requirement.

                        </p>

                    </div>

                    <button

                        onClick={onClose}

                        className="rounded-xl p-2 hover:bg-slate-100"

                    >

                        <X size={22} />

                    </button>

                </div>

                <form

                    onSubmit={handleSubmit}

                    className="space-y-5 p-6"

                >

                    {/* Search */}

                    <div className="relative">

                        <Search

                            size={18}

                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"

                        />

                        <input

                            type="text"

                            value={search}

                            onChange={(e) =>

                                setSearch(e.target.value)

                            }

                            placeholder="Search Recruiter..."

                            className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Recruiters */}

                    <div className="max-h-[350px] overflow-y-auto rounded-xl border">

                        {

                            loadingEmployees

                                ?

                                <div className="p-8 text-center">

                                    Loading...

                                </div>

                                :

                                filtered.map(emp => (

                                    <label

                                        key={emp._id}

                                        className="flex cursor-pointer items-center justify-between border-b p-4 hover:bg-slate-50"

                                    >

                                        <div>

                                            <div className="font-semibold">

                                                {emp.user?.name}

                                            </div>

                                            <div className="text-sm text-slate-500">

                                                {emp.employeeCode}

                                            </div>

                                            <div className="text-xs text-slate-400">

                                                {emp.department}

                                            </div>

                                        </div>

                                        <input

                                            type="radio"

                                            checked={

                                                selected ===

                                                emp.user?._id

                                            }

                                            onChange={() =>

                                                setSelected(

                                                    emp.user?._id

                                                )

                                            }

                                        />

                                    </label>

                                ))

                        }

                    </div>

                    {/* Footer */}

                    <div className="flex justify-end gap-3 border-t pt-5">

                        <button

                            type="button"

                            onClick={onClose}

                            className="rounded-xl border px-5 py-3"

                        >

                            Cancel

                        </button>

                        <button

                            type="submit"

                            disabled={

                                loading ||

                                !selected

                            }

                            className="inline-flex items-center gap-2 rounded-xl bg-[#0D3B8E] px-6 py-3 font-semibold text-white hover:bg-[#082F74] disabled:opacity-50"

                        >

                            <UserCheck size={18} />

                            {

                                loading

                                    ? "Assigning..."

                                    : "Assign Recruiter"

                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}