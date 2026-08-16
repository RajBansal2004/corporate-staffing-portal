"use client";

import { useEffect, useMemo, useState } from "react";

import { useRouter } from "next/navigation";

import { Plus } from "lucide-react";

import { toast } from "sonner";

import PageHeader from "../../components/admin/common/PageHeader";
import EmptyState from "../../components/admin/common/EmptyState";
import Pagination from "../../components/admin/common/Pagination";

import CandidateSearch from "../../components/admin/candidates/CandidateSearch";
import CandidateTable from "../../components/admin/candidates/CandidateTable";

import {
    getCandidates,
    deleteCandidate,
} from "../../services/candidate.service";


export default function CandidatePage() {

    const router = useRouter();

    const [loading, setLoading] = useState(true);

    const [candidates, setCandidates] = useState([]);

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");

    const [pagination, setPagination] = useState({

        page: 1,

        limit: 10,

        total: 0,

        totalPages: 1

    });


    useEffect(() => {

        loadCandidates();

    }, []);



    async function loadCandidates(page = 1) {

        try {

            setLoading(true);

            const res = await getCandidates(
                page,
                10
            );


            setCandidates(
                res.data || []
            );


            setPagination({

                page: res.page || 1,

                limit: 10,

                total: res.total || res.count || 0,

                totalPages: Math.ceil(
                    (res.total || res.count || 0) / 10
                )

            });


        } catch {

            toast.error(
                "Unable to load candidates"
            );

        } finally {

            setLoading(false);

        }

    }



    async function handleDelete(id) {

        try {

            await deleteCandidate(id);

            toast.success(

                "Candidate Deleted"

            );

            loadCandidates(

                pagination.page

            );


        }

        catch {

            toast.error(

                "Delete Failed"

            );

        }

    }



    function handleView(candidate) {

        router.push(

            `/admin/candidates/${candidate._id}`

        );

    }



    function handleEdit(candidate) {

        router.push(

            `/admin/candidates/${candidate._id}/edit`

        );

    }



    const filtered = useMemo(() => {


        const keyword = search.toLowerCase();


        return candidates.filter((item) => {


            const matchSearch =


                item.user?.name

                    ?.toLowerCase()

                    .includes(keyword)


                ||


                item.user?.email

                    ?.toLowerCase()

                    .includes(keyword)


                ||


                item.user?.mobile

                    ?.includes(keyword)


                ||


                item.qualification

                    ?.toLowerCase()

                    .includes(keyword)


                ||


                item.currentLocation

                    ?.toLowerCase()

                    .includes(keyword);



            const matchStatus =

                !status ||

                item.status === status;



            return (

                matchSearch &&

                matchStatus

            );


        });


    }, [

        candidates,

        search,

        status

    ]);



    return (

        <div className="space-y-6">


            <PageHeader

                title="Candidates"

                breadcrumb={[

                    {

                        label: "Dashboard",

                        href: "/admin/dashboard"

                    },

                    {

                        label: "Candidates"

                    }

                ]}

                buttonText="Add Candidate"

                buttonLink="/admin/candidates/create"

                buttonIcon={<Plus size={18} />}

            />



            <div className="rounded-2xl border bg-white p-5">


                <CandidateSearch

                    value={search}

                    onChange={setSearch}

                    status={status}

                    onStatusChange={setStatus}

                />


            </div>



            {

                loading ?


                    <div className="rounded-2xl border border-slate-200/70 bg-white p-16 text-center shadow-[0_2px_16px_rgba(15,23,42,0.04)]">

                        Loading...

                    </div>


                    :


                    filtered.length === 0 ?


                        <EmptyState

                            title="No Candidates"

                            description="Candidate records not found."

                        />


                        :


                        <>


                            <CandidateTable

                                candidates={filtered}

                                onView={handleView}

                                onEdit={handleEdit}

                                onDelete={handleDelete}

                            />


                            <Pagination

                                currentPage={pagination.page}

                                totalPages={pagination.totalPages}

                                totalRecords={pagination.total}

                                perPage={pagination.limit}

                                onPageChange={(page) => {

                                    loadCandidates(page);

                                }}

                                label="Candidates"

                            />


                        </>


            }


        </div>

    );

}