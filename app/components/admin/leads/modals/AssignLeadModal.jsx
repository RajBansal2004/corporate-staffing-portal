"use client";

import { useEffect, useState } from "react";

import Modal from "../../../../components/admin/common/Modal";

import * as leadService from "../../../../services/lead.service";
import { getEmployees } from "../../../../services/employee.service";

export default function AssignLeadModal({
    open,
    onClose,
    lead,
    onSuccess,
}) {

    const [users, setUsers] = useState([]);
    const [userId, setUserId] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {

        if (!open) return;

        loadEmployees();

    }, [open]);

    const loadEmployees = async () => {
        try {
            const res = await getEmployees(1, 100);

            console.log(res);

            setUsers(res.data || []);

        } catch (err) {
            console.error(err);
        }
    };

    const assign = async () => {

        if (!userId) {
            alert("Please select an executive");
            return;
        }

        try {

            setLoading(true);

            await leadService.assignExecutive(
                lead._id,
                userId
            );

            onSuccess?.();

            onClose();

        } catch (err) {

            alert(
                err.response?.data?.message ||
                "Assignment Failed"
            );

        } finally {

            setLoading(false);

        }

    };

    if (!lead) return null;

    return (

        <Modal
            open={open}
            onClose={onClose}
            title="Assign Executive"
            size="max-w-xl"
        >

            <div className="space-y-5">

                <div>

                    <label className="mb-2 block font-medium">

                        Executive

                    </label>

                    <select
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                        className="w-full rounded-xl border px-4 py-3"
                    >
                        <option value="">Select Executive</option>

                        {users.map((emp) => (
                            <option
                                key={emp._id}
                                value={emp.user?._id}
                            >
                                {emp.user?.name} ({emp.employeeCode})
                            </option>
                        ))}
                    </select>

                </div>

                <div className="flex justify-end gap-3">

                    <button
                        onClick={onClose}
                        className="rounded-xl border px-5 py-2"
                    >
                        Cancel
                    </button>

                    <button
                        disabled={loading}
                        onClick={assign}
                        className="rounded-xl bg-[#0D3B8E] px-5 py-2 text-white"
                    >
                        {loading
                            ? "Assigning..."
                            : "Assign"}
                    </button>

                </div>

            </div>

        </Modal>

    );

}