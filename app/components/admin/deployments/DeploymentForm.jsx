"use client";

import { useEffect, useState } from "react";

import { getEmployees } from "../../../services/employee.service";
import { getClients } from "../../../services/client.service";
import { getSites } from "../../../services/clientSite.service";

const initialState = {
    employee: "",
    client: "",
    site: "",

    department: "",
    designation: "",

    reportingManager: "",
    supervisorName: "",
    supervisorMobile: "",

    shift: "General",
    weeklyOff: "Sunday",

    deploymentDate: "",
    contractStartDate: "",
    contractEndDate: "",

    salary: 0,

    attendanceMode: "Manual",

    overtimeAllowed: false,

    remarks: "",
};

export default function DeploymentForm({
    defaultValues,
    onSubmit,
    loading,
}) {

    const [form, setForm] = useState(initialState);

    const [employees, setEmployees] = useState([]);

    const [clients, setClients] = useState([]);

    const [sites, setSites] = useState([]);

    const [loadingEmployees, setLoadingEmployees] = useState(false);

    const [loadingClients, setLoadingClients] = useState(false);

    const [loadingSites, setLoadingSites] = useState(false);

    useEffect(() => {

        async function loadEmployees() {

            try {

                setLoadingEmployees(true);


                const res = await getEmployees(
                    1,
                    500
                );
                console.log("Employee Response:", res);

                setEmployees(res.data || []);

            } finally {

                setLoadingEmployees(false);

            }

        }

        loadEmployees();

    }, []);

    useEffect(() => {

        async function loadClients() {

            try {

                setLoadingClients(true);

                const res = await getClients(
                    1,
                    500
                );

                setClients(res.data || []);

            } finally {

                setLoadingClients(false);

            }

        }

        loadClients();

    }, []);

    useEffect(() => {

        if (!form.client) {

            setSites([]);

            return;

        }

        async function loadSites() {

            try {

                setLoadingSites(true);

                const clientId =
                    typeof form.client === "object"
                        ? form.client?._id
                        : form.client;

                const res = await getSites(
                    1,
                    500,
                    {
                        client: clientId,
                    }
                );

                setSites(res.data || []);

            } finally {

                setLoadingSites(false);

            }

        }

        loadSites();

    }, [form.client]);

    useEffect(() => {

        if (!defaultValues) {

            setForm(initialState);

            return;

        }

        setForm({

            ...initialState,

            ...defaultValues,

            employee:
                defaultValues.employee?._id ||
                defaultValues.employee ||
                "",

            client:
                defaultValues.client?._id ||
                defaultValues.client ||
                "",

            site:
                defaultValues.site?._id ||
                defaultValues.site ||
                "",

            deploymentDate:
                defaultValues.deploymentDate?.slice(
                    0,
                    10
                ) || "",

            contractStartDate:
                defaultValues.contractStartDate?.slice(
                    0,
                    10
                ) || "",

            contractEndDate:
                defaultValues.contractEndDate?.slice(
                    0,
                    10
                ) || "",

        });

    }, [defaultValues]);


    const handleSubmit = (e) => {

        e.preventDefault();

        const formData = new FormData();

        Object.entries(form).forEach(([key, value]) => {

            if (
                value === undefined ||
                value === null ||
                value === ""
            ) {
                return;
            }

            if (key === "documents") {

                if (Array.isArray(value)) {

                    value.forEach(file => {

                        formData.append(
                            "documents",
                            file
                        );

                    });

                }

                return;

            }

            formData.append(
                key,
                value
            );

        });
        for (const pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }

        onSubmit(formData);

    };



    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value,
            ...(name === "client" ? { site: "" } : {}),
        }));

    };



    const handleCheckbox = (e) => {

        const {
            name,
            checked
        } = e.target;

        setForm(prev => ({

            ...prev,

            [name]: checked,

        }));

    };



    const handleFiles = (e) => {

        setForm(prev => ({

            ...prev,

            documents: Array.from(
                e.target.files
            ),

        }));

    };


    return (

        <form
            onSubmit={handleSubmit}
            className="space-y-8 p-6"
        >

            {/* ===========================
        Employee Information
    =========================== */}

            <div>

                <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">

                    Employee Deployment

                </h3>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                    {/* Employee */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Employee *

                        </label>

                        <select

                            required

                            name="employee"

                            value={form.employee}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        >

                            <option value="">

                                {

                                    loadingEmployees

                                        ? "Loading Employees..."

                                        : "Select Employee"

                                }

                            </option>

                            {

                                employees.map(emp => (

                                    <option

                                        key={emp._id}

                                        value={emp._id}

                                    >

                                        {emp.employeeCode} - {emp.user?.name}

                                    </option>

                                ))

                            }

                        </select>

                    </div>

                    {/* Client */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Client *

                        </label>

                        <select

                            required

                            name="client"

                            value={form.client}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        >

                            <option value="">

                                {

                                    loadingClients

                                        ? "Loading Clients..."

                                        : "Select Client"

                                }

                            </option>

                            {

                                clients.map(client => (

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

                        <label className="mb-2 block text-sm font-medium">

                            Client Site *

                        </label>

                        <select

                            required

                            name="site"

                            value={form.site}

                            onChange={handleChange}

                            disabled={!form.client}

                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-[#0D3B8E] disabled:bg-slate-100"

                        >

                            <option value="">

                                {

                                    loadingSites

                                        ? "Loading Sites..."

                                        : "Select Site"

                                }

                            </option>

                            {

                                sites.map(site => (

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

                    {/* Department */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Department

                        </label>

                        <input

                            name="department"

                            value={form.department}

                            onChange={handleChange}

                            placeholder="Security"

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Designation */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Designation

                        </label>

                        <input

                            name="designation"

                            value={form.designation}

                            onChange={handleChange}

                            placeholder="Security Guard"

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Reporting Manager */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Reporting Manager

                        </label>

                        <input

                            name="reportingManager"

                            value={form.reportingManager}

                            onChange={handleChange}

                            placeholder="Operations Manager"

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                </div>

            </div>
            {/* ===========================
        Deployment Schedule
    =========================== */}

            <div>

                <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">

                    Deployment Schedule

                </h3>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                    {/* Supervisor */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Supervisor Name

                        </label>

                        <input

                            name="supervisorName"

                            value={form.supervisorName}

                            onChange={handleChange}

                            placeholder="Site Supervisor"

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Supervisor Mobile */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Supervisor Mobile

                        </label>

                        <input

                            name="supervisorMobile"

                            value={form.supervisorMobile}

                            onChange={handleChange}

                            placeholder="9876543210"

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Shift */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Shift

                        </label>

                        <select

                            name="shift"

                            value={form.shift}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        >

                            <option value="Morning">

                                Morning

                            </option>

                            <option value="Evening">

                                Evening

                            </option>

                            <option value="Night">

                                Night

                            </option>

                            <option value="General">

                                General

                            </option>

                            <option value="Rotational">

                                Rotational

                            </option>

                        </select>

                    </div>

                    {/* Weekly Off */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Weekly Off

                        </label>

                        <select

                            name="weeklyOff"

                            value={form.weeklyOff}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        >

                            <option>Sunday</option>

                            <option>Monday</option>

                            <option>Tuesday</option>

                            <option>Wednesday</option>

                            <option>Thursday</option>

                            <option>Friday</option>

                            <option>Saturday</option>

                        </select>

                    </div>

                    {/* Deployment Date */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Deployment Date *

                        </label>

                        <input

                            required

                            type="date"

                            name="deploymentDate"

                            value={form.deploymentDate}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Contract Start */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Contract Start

                        </label>

                        <input

                            type="date"

                            name="contractStartDate"

                            value={form.contractStartDate}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Contract End */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Contract End

                        </label>

                        <input

                            type="date"

                            name="contractEndDate"

                            value={form.contractEndDate}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Relieving Date */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Relieving Date

                        </label>

                        <input

                            type="date"

                            name="relievingDate"

                            value={form.relievingDate}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Status */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Status

                        </label>

                        <select

                            name="status"

                            value={form.status}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        >

                            <option value="Pending">

                                Pending

                            </option>

                            <option value="Active">

                                Active

                            </option>

                            <option value="Transferred">

                                Transferred

                            </option>

                            <option value="Relieved">

                                Relieved

                            </option>

                            <option value="Completed">

                                Completed

                            </option>

                            <option value="Cancelled">

                                Cancelled

                            </option>

                        </select>

                    </div>

                </div>

            </div>
            {/* ===========================
        Attendance & Payroll
    =========================== */}

            <div>

                <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">

                    Attendance & Payroll

                </h3>

                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                    {/* Salary */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Salary (₹)

                        </label>

                        <input

                            type="number"

                            name="salary"

                            value={form.salary}

                            onChange={handleChange}

                            placeholder="18000"

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Attendance */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Attendance Mode

                        </label>

                        <select

                            name="attendanceMode"

                            value={form.attendanceMode}

                            onChange={handleChange}

                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        >

                            <option value="Manual">

                                Manual

                            </option>

                            <option value="QR">

                                QR Code

                            </option>

                            <option value="Biometric">

                                Biometric

                            </option>

                            <option value="Mobile GPS">

                                Mobile GPS

                            </option>

                        </select>

                    </div>

                    {/* Biometric */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Biometric Machine ID

                        </label>

                        <input

                            name="biometricMachineId"

                            value={form.biometricMachineId}

                            onChange={handleChange}

                            placeholder="BIO-1001"

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* QR */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            QR Code

                        </label>

                        <input

                            name="qrCode"

                            value={form.qrCode}

                            onChange={handleChange}

                            placeholder="QR-EMP-0001"

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Geo Fence */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Geo Fence Radius (Meter)

                        </label>

                        <input

                            type="number"

                            name="geoFenceRadius"

                            value={form.geoFenceRadius}

                            onChange={handleChange}

                            placeholder="100"

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Overtime */}

                    <div className="flex items-end">

                        <label className="flex items-center gap-3 rounded-xl border border-slate-300 px-5 py-3">

                            <input

                                type="checkbox"

                                name="overtimeAllowed"

                                checked={form.overtimeAllowed}

                                onChange={(e) =>
                                    setForm(prev => ({
                                        ...prev,
                                        overtimeAllowed: e.target.checked,
                                    }))
                                }

                                className="h-5 w-5"

                            />

                            <span className="font-medium">

                                Overtime Allowed

                            </span>

                        </label>

                    </div>

                </div>

            </div>



            {/* ===========================
        Remarks & Documents
    =========================== */}

            <div>

                <h3 className="mb-5 border-b pb-2 text-lg font-semibold text-slate-800">

                    Additional Details

                </h3>

                <div className="grid gap-5">

                    {/* Remarks */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Remarks

                        </label>

                        <textarea

                            rows={4}

                            name="remarks"

                            value={form.remarks}

                            onChange={handleChange}

                            placeholder="Any deployment notes..."

                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none resize-none focus:border-[#0D3B8E]"

                        />

                    </div>

                    {/* Upload */}

                    <div>

                        <label className="mb-2 block text-sm font-medium">

                            Deployment Documents

                        </label>

                        <input

                            type="file"

                            multiple

                            accept=".pdf,.jpg,.jpeg,.png"

                            onChange={(e) =>
                                setForm(prev => ({
                                    ...prev,
                                    documents: Array.from(e.target.files),
                                }))
                            }

                            className="
                        block
                        w-full
                        rounded-xl
                        border
                        border-slate-300
                        bg-white
                        px-4
                        py-3
                        text-sm
                        file:mr-4
                        file:rounded-lg
                        file:border-0
                        file:bg-[#0D3B8E]
                        file:px-4
                        file:py-2
                        file:text-white
                        hover:file:bg-[#082F74]
                    "

                        />

                    </div>

                </div>

            </div>


            <div className="flex flex-col-reverse gap-3 border-t pt-8 sm:flex-row sm:justify-end">

                <button

                    type="button"

                    onClick={() =>

                        setForm(initialState)

                    }

                    className="
            rounded-xl
            border
            border-slate-300
            px-7
            py-3
            font-medium
            text-slate-700
            transition
            hover:bg-slate-100
        "

                >

                    Reset

                </button>

                <button

                    type="submit"

                    disabled={loading}

                    className="
            rounded-xl
            bg-[#0D3B8E]
            px-8
            py-3
            font-semibold
            text-white
            transition
            hover:bg-[#082F74]
            disabled:cursor-not-allowed
            disabled:opacity-60
        "

                >

                    {

                        loading

                            ? "Saving..."

                            : defaultValues

                                ? "Update Deployment"

                                : "Create Deployment"

                    }

                </button>

            </div>

        </form>
    )
}