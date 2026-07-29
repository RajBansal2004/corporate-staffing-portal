"use client";

import { useEffect, useState } from "react";

import LeaveService from "../../services/leave.service";

import LeaveHero from "../../components/employee/leaves/LeaveHero";
import LeaveStats from "../../components/employee/leaves/LeaveStats";
// import LeaveBalance from "../../components/employee/leaves/LeaveBalance";
import LeaveTable from "../../components/employee/leaves/LeaveTable";

export default function EmployeeLeaveDashboard() {

    const [loading, setLoading] = useState(true);

    const [employee, setEmployee] = useState(null);

    const [stats, setStats] = useState({});

    const [balance, setBalance] = useState({});

    const [history, setHistory] = useState([]);

    useEffect(() => {

        loadDashboard();

    }, []);

    async function loadDashboard() {

        try {

            setLoading(true);

            const res = await LeaveService.getMyDashboard();

            setEmployee(res.data.data.employee);

            setStats(res.data.data.stats);

            setBalance(res.data.data.balance);

            setHistory(res.data.data.history);

        } catch (err) {

            console.error(err);

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="space-y-8">

            <LeaveHero
                employee={employee}
                balance={balance.casual}
            />

            <LeaveStats
                stats={stats}
            />

            {/* <LeaveBalance
                balance={balance}
            /> */}

            <LeaveTable
                data={history}
                loading={loading}
                pagination={{
                    page: 1,
                    totalPages: 1,
                    total: history.length,
                    limit: history.length
                }}
            />

        </div>

    );

}