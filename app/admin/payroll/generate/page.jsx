"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
    Calendar,
    Users,
    Building2,
    Briefcase,
    PlayCircle,
    Loader2,
} from "lucide-react";

import { toast } from "react-hot-toast";

import payrollService from "../../../services/payroll.service";
import * as clientService from "../../../services/client.service";
import * as siteService from "../../../services/clientSite.service";
import * as employeeService from "../../../services/employee.service";
export default function GeneratePayrollPage() {

    const router = useRouter();

    const currentDate = new Date();

    const [form, setForm] = useState({

        client: "",

        site: "",

        department: "",

        month: currentDate.getMonth() + 1,

        year: currentDate.getFullYear(),

        employeeType: "all"

    });

    const [clients, setClients] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [sites, setSites] = useState([]);
    const [selectedEmployees, setSelectedEmployees] = useState([]);
    const [departments, setDepartments] = useState([]);

    const [loading, setLoading] = useState(false);

    const [masterLoading, setMasterLoading] = useState(true);

    const months = useMemo(() => [

        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"

    ], []);


    const update = (name, value) => {

        setForm((prev) => ({

            ...prev,

            [name]: value

        }));

    };

    const handleClientChange = async (clientId) => {

        update("client", clientId);
        update("site", "");

        await loadSites(clientId);

        await loadEmployees({
            client: clientId
        });
    };

    const loadClients = async () => {

        try {

            const res = await clientService.getClients(

                1,

                500,

                {}

            );

            setClients(res.data || []);

        }

        catch (error) {

            console.error(error);

            toast.error("Unable to load clients.");

        }

    };

    const loadSites = async (clientId = "") => {

        try {

            const filters = {};

            if (clientId) {

                filters.client = clientId;

            }

            const res = await siteService.getSites(

                1,

                500,

                filters

            );

            setSites(res.data || []);

        }

        catch (error) {

            console.error(error);

            toast.error("Unable to load sites.");

        }

    };
    const loadEmployees = async (filters = {}) => {
        try {
            const res = await employeeService.getEmployees(
                1,
                500,
                filters
            );

            setEmployees(res.data || []);
        } catch (error) {
            console.error(error);
            toast.error("Unable to load employees.");
        }
    };
    const loadMasters = async () => {

        try {

            setMasterLoading(true);

            await Promise.all([

                loadClients(),

                loadSites(),
                loadEmployees(),
            ]);

        }

        finally {

            setMasterLoading(false);

        }

    };

    useEffect(() => {

        loadMasters();

    }, []);


    const validateForm = () => {

        if (!form.month) {

            toast.error("Please select month.");

            return false;

        }

        if (!form.year) {

            toast.error("Please enter year.");

            return false;

        }

        if (Number(form.year) < 2020) {

            toast.error("Invalid payroll year.");

            return false;

        }

        return true;

    };

    const handleGenerate = async () => {

        if (!validateForm()) {

            return;

        }

        try {

            setLoading(true);

            const payload = {

                client: form.client || undefined,

                site: form.site || undefined,

                department: form.department || undefined,

                month: Number(form.month),

                year: Number(form.year),

                employeeType: form.employeeType

            };

            const response = await payrollService.generatePayroll(payload);

            toast.success(

                response.message ||

                "Payroll generated successfully."

            );

            router.push("/admin/payroll");

        }

        catch (error) {

            console.error(error);

            toast.error(

                error.response?.data?.message ||

                "Payroll generation failed."

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="mx-auto max-w-6xl space-y-8">

            <div>

                <h1 className="text-3xl font-bold tracking-tight">

                    Generate Payroll

                </h1>

                <p className="mt-2 text-slate-500">

                    Generate monthly payroll for employees based on
                    attendance, salary structure and deployment.

                </p>

            </div>

            {/* Card */}

            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

                {/* Loading */}

                {

                    masterLoading && (

                        <div className="flex items-center justify-center py-24">

                            <Loader2
                                className="h-8 w-8 animate-spin text-blue-600"
                            />

                        </div>

                    )

                }

                {

                    !masterLoading && (

                        <>

                            <div className="grid gap-6 p-8 md:grid-cols-2 lg:grid-cols-3">

                                {/* Client */}

                                <div>

                                    <label className="mb-2 flex items-center gap-2 text-sm font-medium">

                                        <Building2 size={16} />

                                        Client

                                    </label>

                                    <select

                                        value={form.client}

                                        onChange={(e) =>

                                            handleClientChange(

                                                e.target.value

                                            )

                                        }

                                        className="
                                        w-full
                                        rounded-xl
                                        border
                                        border-slate-300
                                        px-4
                                        py-3
                                        outline-none
                                        focus:border-blue-500
                                    "

                                    >

                                        <option value="">

                                            All Clients

                                        </option>

                                        {

                                            clients.map((client) => (

                                                <option

                                                    key={client._id}

                                                    value={client._id}

                                                >

                                                    {client.companyName}

                                                </option>

                                            ))

                                        }

                                    </select>

                                </div>

                                {/* Site */}

                                <div>

                                    <label className="mb-2 flex items-center gap-2 text-sm font-medium">

                                        <Building2 size={16} />

                                        Site

                                    </label>

                                    <select

                                        value={form.site}

                                        onChange={(e) =>

                                            update(
                                                "site",
                                                e.target.value
                                            )

                                        }

                                        className="
                                        w-full
                                        rounded-xl
                                        border
                                        border-slate-300
                                        px-4
                                        py-3
                                        outline-none
                                        focus:border-blue-500
                                    "

                                    >

                                        <option value="">

                                            All Sites

                                        </option>

                                        {

                                            sites.map((site) => (

                                                <option

                                                    key={site._id}

                                                    value={site._id}

                                                >

                                                    {site.siteName}

                                                </option>

                                            ))

                                        }

                                    </select>


                                </div>
                                {

                                    form.client &&

                                    sites.length === 0 && (

                                        <p className="mt-2 text-xs text-orange-600">

                                            No sites available for selected client.

                                        </p>

                                    )

                                }

                                {/* Month */}

                                <div>

                                    <label className="mb-2 flex items-center gap-2 text-sm font-medium">

                                        <Calendar size={16} />

                                        Month

                                    </label>

                                    <select

                                        value={form.month}

                                        onChange={(e) =>

                                            update(
                                                "month",
                                                Number(e.target.value)
                                            )

                                        }

                                        className="
                                        w-full
                                        rounded-xl
                                        border
                                        border-slate-300
                                        px-4
                                        py-3
                                    "

                                    >

                                        {

                                            months.map((month, index) => (

                                                <option

                                                    key={month}

                                                    value={index + 1}

                                                >

                                                    {month}

                                                </option>

                                            ))

                                        }

                                    </select>

                                </div>

                                {/* Year */}

                                <div>

                                    <label className="mb-2 text-sm font-medium">

                                        Year

                                    </label>

                                    <input

                                        type="number"

                                        min={2020}

                                        max={2050}

                                        value={form.year}

                                        onChange={(e) =>

                                            update(
                                                "year",
                                                Number(e.target.value)
                                            )

                                        }

                                        className="
                                        w-full
                                        rounded-xl
                                        border
                                        border-slate-300
                                        px-4
                                        py-3
                                    "

                                    />

                                </div>

                            </div>

                            {/* Footer */}

                            <div className="flex items-center justify-between border-t border-slate-200 p-6">

                                <p className="text-sm text-slate-500">

                                    Payroll will be generated for the selected
                                    criteria.

                                </p>

                                <button

                                    onClick={handleGenerate}

                                    disabled={loading}

                                    className="
                                    inline-flex
                                    items-center
                                    gap-2
                                    rounded-xl
                                    bg-blue-600
                                    px-6
                                    py-3
                                    font-medium
                                    text-white
                                    transition
                                    hover:bg-blue-700
                                    disabled:opacity-60
                                    disabled:pointer-events-none
                                "

                                >

                                    {

                                        loading

                                            ? (

                                                <Loader2
                                                    className="h-5 w-5 animate-spin"
                                                />

                                            )

                                            : (

                                                <PlayCircle
                                                    size={18}
                                                />

                                            )

                                    }

                                    {

                                        loading

                                            ? "Generating..."

                                            : "Generate Payroll"

                                    }

                                </button>

                            </div>

                        </>

                    )

                }

            </div>

        </div>

    );
}