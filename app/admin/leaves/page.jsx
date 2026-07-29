"use client";

import { useEffect, useState } from "react";
import LeaveService from "../../services/leave.service";

import LeaveDashboardHero from "../../components/employee/leaves/LeaveDashboardHero";
import LeaveApprovalQueue from "../../components/employee/leaves/LeaveApprovalQueue";
import PageHeader from "../../components/admin/common/PageHeader";

export default function LeaveDashboardPage() {

    const [loading, setLoading] = useState(true);
    const [leaves, setLeaves] = useState([]);

    useEffect(() => {
        loadLeaves();
    }, []);

    async function loadLeaves() {

        try {

            setLoading(true);

            const res = await LeaveService.getLeaves();

            setLeaves(res.data.data || []);

        } finally {

            setLoading(false);

        }

    }

    async function handleApprove(leave) {

        try {

            await LeaveService.approveLeave(leave._id);

            await loadLeaves();

        } catch (err) {

            console.error(err);

        }

    }

    async function handleReject(leave) {

        try {

            await LeaveService.rejectLeave(
                leave._id,
                "Rejected by Admin"
            );

            await loadLeaves();

        } catch (err) {

            console.error(err);

        }

    }

    async function handleBulkApprove(ids) {

        await Promise.all(

            ids.map(id =>
                LeaveService.approveLeave(id)
            )

        );

        loadLeaves();

    }

    async function handleBulkReject(ids) {

        await Promise.all(

            ids.map(id =>
                LeaveService.rejectLeave(
                    id,
                    "Rejected by Admin"
                )
            )

        );

        loadLeaves();

    }

    return (

        <div className="space-y-6">
            <PageHeader
                title="Leave Management"
                breadcrumb={[
                    {
                        label: "Dashboard",
                        href: "/admin/dashboard",
                    },
                    {
                        label: "Leave Management",
                    },
                ]}
                showButton={false}
            />

            <LeaveApprovalQueue

                data={leaves}

                loading={loading}

                onApprove={handleApprove}

                onReject={handleReject}

                onBulkApprove={handleBulkApprove}

                onBulkReject={handleBulkReject}

            />

        </div>

    );

}