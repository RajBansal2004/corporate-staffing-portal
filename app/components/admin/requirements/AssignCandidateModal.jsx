"use client";

import { useEffect, useMemo, useState } from "react";

import {

    X,

    Search,

    UserPlus

} from "lucide-react";

import { getCandidates } from "../../../services/candidate.service";

export default function AssignCandidateModal({

    open,

    loading,

    onClose,

    onSubmit

}) {

    const [candidates, setCandidates] = useState([]);

    const [selected, setSelected] = useState("");

    const [search, setSearch] = useState("");

    useEffect(() => {

        if (open) {

            loadCandidates();

        }

    }, [open]);

   async function loadCandidates() {

    try {

        const res = await getCandidates(1, 500);

        console.log("Candidate API Response:", res);
        console.log("Candidates:", res.data);

        setCandidates(res.data || []);

    } catch (err) {

        console.log(err);

    }

}

    const filtered = useMemo(() => {

        const keyword = search.toLowerCase();

        return candidates.filter(item => {

            return (

                item.user?.name?.toLowerCase().includes(keyword) ||

                item.user?.mobile?.includes(keyword) ||

                item.user?.email?.toLowerCase().includes(keyword) ||

                item.qualification?.toLowerCase().includes(keyword)

            );

        });

    }, [candidates, search]);

    function submit(e) {

        e.preventDefault();

        if (!selected) return;

        onSubmit(selected);

    }

    if (!open) return null;

    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

            <div className="w-full max-w-2xl rounded-3xl bg-white shadow-xl">

                <div className="flex items-center justify-between border-b p-6">

                    <div>

                        <h2 className="text-2xl font-bold">

                            Assign Candidate

                        </h2>

                        <p className="text-sm text-slate-500">

                            Select candidate for this requirement

                        </p>

                    </div>

                    <button

                        onClick={onClose}

                    >

                        <X />

                    </button>

                </div>

                <form

                    onSubmit={submit}

                    className="space-y-5 p-6"

                >

                    <div className="relative">

                        <Search

                            className="absolute left-3 top-3.5"

                            size={18}

                        />

                        <input

                            value={search}

                            onChange={(e) =>

                                setSearch(

                                    e.target.value

                                )

                            }

                            placeholder="Search Candidate"

                            className="w-full rounded-xl border py-3 pl-10 pr-4"

                        />

                    </div>

                    <div className="max-h-80 overflow-y-auto rounded-xl border">

                        {

                            filtered.map(item => (

                                <label

                                    key={item._id}

                                    className="flex cursor-pointer items-center justify-between border-b p-4 hover:bg-slate-50"

                                >

                                    <div>

                                        <div className="font-semibold text-slate-800">

                                            {item.user?.name || "-"}

                                        </div>

                                        <div className="text-sm text-slate-500">

                                            {item.user?.mobile || "-"}

                                        </div>

                                        <div className="text-xs text-slate-400">

                                            {item.user?.email}

                                        </div>

                                        <div className="mt-1 text-xs rounded bg-blue-50 inline-block px-2 py-1 text-blue-700">

                                            {item.qualification}

                                        </div>

                                    </div>

                                    <input

                                        type="radio"

                                        checked={

                                            selected === item._id

                                        }

                                        onChange={() => setSelected(item._id)}

                                    />

                                </label>

                            ))

                        }

                    </div>

                    <div className="flex justify-end gap-3 border-t pt-5">

                        <button

                            type="button"

                            onClick={onClose}

                            className="rounded-xl border px-5 py-3"

                        >

                            Cancel

                        </button>

                        <button

                            disabled={

                                !selected ||

                                loading

                            }

                            className="inline-flex items-center gap-2 rounded-xl bg-[#0D3B8E] px-6 py-3 font-semibold text-white"

                        >

                            <UserPlus size={18} />

                            {

                                loading

                                    ?

                                    "Assigning..."

                                    :

                                    "Assign Candidate"

                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}