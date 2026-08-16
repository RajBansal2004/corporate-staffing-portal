"use client";

import { useEffect, useState, useCallback } from "react";

import { Plus } from "lucide-react";

import AttendanceTable from "../../components/admin/attendance/AttendanceTable";
import AttendanceFilters from "../../components/admin/attendance/AttendanceFilters";
import AttendanceStats from "../../components/admin/attendance/AttendanceStats";
import AttendanceModal from "../../components/admin/attendance/AttendanceModal";
import { getEmployees } from "../../services/employee.service";
import { getDeployments } from "../../services/deployment.service";
import { formatWorkedTime } from "../../utils/attendance";

import {
  getAttendance,
  getAttendanceDashboard,
  markAttendance,
  approveAttendance,
  deleteAttendance,
  checkOutAttendance,
} from "../../services/attendance.service";
import Pagination from "../../components/admin/common/Pagination";

export default function AttendancePage() {

  const [attendance, setAttendance] = useState([]);

  const [dashboard, setDashboard] = useState(null);

  const [loading, setLoading] = useState(false);

  const [submitting, setSubmitting] = useState(false);

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const [modalOpen, setModalOpen] = useState(false);

  const [selectedAttendance, setSelectedAttendance] =
    useState(null);

  const [filters, setFilters] = useState({
    employee: "",
    client: "",
    site: "",
    status: "",
    date: "",
  });

  const [employees, setEmployees] = useState([]);

  const [deployments, setDeployments] = useState([]);
  const [total, setTotal] = useState(0);
  const loadDashboard = useCallback(async () => {
    try {

      const res =
        await getAttendanceDashboard();

      setDashboard(res.data);

    } catch (err) {

      console.log(err);

    }
  }, []);


  const loadAttendance = useCallback(async () => {

    try {

      setLoading(true);

      const res =
        await getAttendance({

          page,

          ...filters,

        });

      setAttendance(res.data || []);
      setTotalPages(res.totalPages || 1);
      setTotal(res.total || 0);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }

  }, [page, filters]);


  useEffect(() => {
    loadDashboard();
    loadEmployees();
    loadDeployments();
  }, [loadDashboard]);

  useEffect(() => {
    loadAttendance();
  }, [loadAttendance]);


  const handleFilter = (key, value) => {

    setPage(1);

    setFilters((prev) => ({

      ...prev,

      [key]: value,

    }));

  };



  const resetFilters = () => {

    setFilters({

      employee: "",

      client: "",

      site: "",

      status: "",

      date: "",

    });

    setPage(1);

  };


  const handleCreate = async (payload) => {

    try {

      setSubmitting(true);

      await markAttendance(payload);

      setModalOpen(false);

      loadAttendance();

      loadDashboard();

    } catch (err) {

      console.log(err);

    } finally {

      setSubmitting(false);

    }

  };


  const handleApprove = async (row) => {

    try {

      await approveAttendance(row._id);

      loadAttendance();

      loadDashboard();

    } catch (err) {

      console.log(err);

    }

  };


  const handleCheckout = async (row) => {

    try {

      await checkOutAttendance(row._id);

      loadAttendance();

    } catch (err) {

      console.log(err);

    }

  };



  const handleDelete = async (row) => {

    const ok = window.confirm(
      "Delete Attendance?"
    );

    if (!ok) return;

    try {

      await deleteAttendance(row._id);

      loadAttendance();

      loadDashboard();

    } catch (err) {

      console.log(err);

    }

  };


  const loadEmployees = async () => {
    try {
      const res = await getEmployees({
        page: 1,
        limit: 1000,
      });

      setEmployees(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };


  const loadDeployments = async () => {
    try {
      const res = await getDeployments({
        page: 1,
        limit: 1000,
        status: "Active",
      });

      setDeployments(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const handleView = (row) => {

    setSelectedAttendance(row);

  };
  return (
    <>
      <div className="space-y-6">



        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          <div>

            <h1 className="text-2xl font-bold text-gray-900">
              Attendance Management
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage employee attendance, approvals and reports.
            </p>

          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="
              inline-flex
              items-center
              gap-2
              rounded-lg
              bg-[#0D3B8E]
              px-5
              py-2.5
              text-white
              shadow
              transition
              hover:bg-[#082F74]
            "
          >
            <Plus size={18} />

            Mark Attendance
          </button>

        </div>



        <AttendanceStats
          dashboard={dashboard}
        />



        <AttendanceFilters
          filters={filters}
          onChange={handleFilter}
          onReset={resetFilters}
        />



        {loading ? (

          <div className="rounded-3xl border border-slate-200/70 bg-white p-16 text-center shadow-[0_2px_16px_rgba(15,23,42,0.04)]">

            <div className="animate-pulse text-gray-500">
              Loading Attendance...
            </div>

          </div>

        ) : (

          <AttendanceTable
            attendance={attendance}
            onView={handleView}
            onApprove={handleApprove}
            onCheckout={handleCheckout}
            onDelete={handleDelete}
          />

        )}



        <Pagination
          currentPage={page}
          totalPages={totalPages}
          totalRecords={total}
          perPage={10}
          label="Attendance Records"
          onPageChange={setPage}
        />

      </div>


      <AttendanceModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreate}
        loading={submitting}
        employees={employees}
        deployments={deployments}
        defaultValues={{}}
      />


      {selectedAttendance && (

        <div className="fixed inset-0 bg-black/40 flex justify-end z-50">

          <div className="w-full max-w-xl bg-white h-screen overflow-y-auto">

            <div className="flex justify-between items-center border-b p-5">

              <h2 className="text-xl font-semibold">
                Attendance Details
              </h2>

              <button
                onClick={() => setSelectedAttendance(null)}
              >
                ✕
              </button>

            </div>

            <div className="p-6 space-y-4">

              <div>

                <p className="text-gray-500">
                  Attendance No
                </p>

                <p>{selectedAttendance.attendanceNo}</p>

              </div>

              <div>

                <p className="text-gray-500">
                  Employee
                </p>

                <p>
                  {selectedAttendance.employee?.user?.name ||
                    selectedAttendance.employee?.employeeCode}
                </p>

              </div>

              <div>

                <p className="text-gray-500">
                  Client
                </p>

                <p>
                  {selectedAttendance.client?.companyName}
                </p>

              </div>

              <div>

                <p className="text-gray-500">
                  Site
                </p>

                <p>
                  {selectedAttendance.site?.siteName}
                </p>

              </div>

              <div>

                <p className="text-gray-500">
                  Status
                </p>

                <p>
                  {selectedAttendance.status}
                </p>

              </div>

              <div>

                <p className="text-gray-500">
                  Worked Time
                </p>
                <p className="font-semibold text-gray-900">

                  🕒 {formatWorkedTime(selectedAttendance.totalHours)}

                </p>

              </div>

              <div>

                <p className="text-gray-500">
                  OT
                </p>

                <p>
                  {formatWorkedTime(selectedAttendance.overtimeHours)}
                </p>

              </div>

              <div>

                <p className="text-gray-500">
                  Remarks
                </p>

                <p>
                  {selectedAttendance.remarks || "-"}
                </p>

              </div>

            </div>

          </div>

        </div>

      )}

    </>

  );

}