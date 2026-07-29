"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";

import PageHeader from "../../components/admin/common/PageHeader";
import EmptyState from "../../components/admin/common/EmptyState";

import JobSearch from "../../components/admin/jobs/JobSearch";
import JobTable from "../../components/admin/jobs/JobTable";
import JobModal from "../../components/admin/jobs/JobModal";

import {

    getJobs,

    createJob,

    updateJob,

    deleteJob,

} from "../../services/job.service";
import Pagination from "@/app/components/admin/common/Pagination";

export default function JobPage() {

    const [jobs, setJobs] = useState([]);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [search, setSearch] = useState("");

    const [department, setDepartment] = useState("");

    const [status, setStatus] = useState("");

    const [employmentType, setEmploymentType] = useState("");

    const [selected, setSelected] = useState(null);

    const [open, setOpen] = useState(false);


    const [page, setPage] = useState(1);

    const [limit] = useState(10);

    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 1
    });

    async function loadJobs(page = 1) {

        try {

            setLoading(true);

            const res = await getJobs({
                page,
                limit: 10
            });

            setJobs(res.data || []);

            setPagination(
                res.pagination
            );

        } catch (err) {

            toast.error(
                err.response?.data?.message ||
                err.message ||
                "Unable to load jobs"
            );

        } finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        loadJobs();

    }, [page]);


    const filtered = useMemo(() => {

        const keyword = search.toLowerCase();

        return jobs.filter(job => {

            const matchSearch =

                job.title

                    ?.toLowerCase()

                    .includes(keyword)

                ||

                job.location

                    ?.toLowerCase()

                    .includes(keyword);

            const matchDepartment =

                !department ||

                job.department

                    ?.toLowerCase()

                    .includes(

                        department.toLowerCase()

                    );

            const matchStatus =

                !status ||

                job.status === status;

            const matchEmployment =

                !employmentType ||

                job.employmentType === employmentType;

            return (

                matchSearch &&

                matchDepartment &&

                matchStatus &&

                matchEmployment

            );

        });

    }, [

        jobs,

        search,

        department,

        status,

        employmentType,

    ]);

    async function handleSubmit(data) {

        try {

            setSaving(true);

            if (selected) {

                await updateJob(

                    selected._id,

                    data

                );

                toast.success(

                    "Job Updated"

                );

            }

            else {

                await createJob(data);

                toast.success(

                    "Job Created"

                );

            }

            setOpen(false);

            setSelected(null);

            loadJobs();

        }

        catch (err) {

            toast.error(

                err.response?.data?.message ||

                "Unable to save job"

            );

        }

        finally {

            setSaving(false);

        }

    }


    async function handleDelete(id) {

        try {

            await deleteJob(id);

            toast.success(

                "Job Deleted"

            );

            loadJobs();

        }

        catch {

            toast.error(

                "Unable to delete job"

            );

        }

    }

    return (

        <>

            <div className="space-y-6">

                <PageHeader

                    title="Jobs"

                    breadcrumb={[
                        {
                            label: "Dashboard",
                            href: "/admin/dashboard"
                        },
                        {
                            label: "Jobs"
                        }
                    ]}

                    buttonText="New Job"

                    buttonLink="/admin/jobs/create"

                />


                <div className="rounded-2xl border border-[#1D4ED8] bg-white p-5">

                    <JobSearch

                        value={search}

                        onChange={(value) => {

                            setSearch(value);

                            setPage(1);

                        }}

                        department={department}

                        onDepartmentChange={(value) => {

                            setDepartment(value);

                            setPage(1);

                        }}

                        status={status}

                        onStatusChange={(value) => {

                            setStatus(value);

                            setPage(1);

                        }}

                        employmentType={employmentType}

                        onEmploymentTypeChange={(value) => {

                            setEmploymentType(value);

                            setPage(1);

                        }}

                    />

                </div>

                {/* Table */}

                {

                    filtered.length === 0

                        ?

                        <EmptyState

                            title="No Jobs"

                            description="No jobs found."

                        />

                        :

                        <JobTable

                            jobs={filtered}

                            onView={(job) => {

                                window.location.href =

                                    `/admin/jobs/${job._id}`;

                            }}

                            onEdit={(job) => {

                                setSelected(job);

                                setOpen(true);

                            }}

                            onDelete={handleDelete}

                        />

                }
                <Pagination

                    currentPage={pagination.page}

                    totalPages={pagination.totalPages}

                    totalRecords={pagination.total}

                    perPage={pagination.limit}

                    onPageChange={(page) => {

                        loadJobs(page);

                    }}

                    label="Jobs"

                />
            </div>

            {/* Modal */}

            <JobModal

                open={open}

                loading={saving}

                defaultValues={selected}

                title={

                    selected

                        ?

                        "Update Job"

                        :

                        "Create Job"

                }

                onClose={() => {

                    setOpen(false);

                    setSelected(null);

                }}

                onSubmit={handleSubmit}

            />

        </>

    );

}