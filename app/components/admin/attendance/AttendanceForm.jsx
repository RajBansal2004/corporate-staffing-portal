"use client";

import { useState, useEffect } from "react";

export default function AttendanceForm({
  defaultValues = {},
  employees = [],
  deployments = [],
  loading,
  onSubmit,
}) {

  const [form, setForm] = useState({
    employee: "",
    deployment: "",
    attendanceDate: "",
    attendanceMode: "Manual",
    checkIn: "",
    status: "Present",
    remarks: "",
  });

  useEffect(() => {
    if (defaultValues) {
      setForm((prev) => ({
        ...prev,
        ...defaultValues,
      }));
    }
  }, [defaultValues]);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const submit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form
      onSubmit={submit}
      className="space-y-5"
    >

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <div>

          <label className="text-sm font-medium">
            Employee
          </label>

          <select
            className="w-full mt-2 border rounded-lg px-3 py-2"
            value={form.employee}
            onChange={(e) =>
              handleChange("employee", e.target.value)
            }
          >

            <option value="">
              Select Employee
            </option>

            {employees.map((emp) => (
              <option
                key={emp._id}
                value={emp._id}
              >
                {emp.user?.name}
              </option>
            ))}

          </select>

        </div>

        <div>

          <label className="text-sm font-medium">
            Deployment
          </label>

          <select
            className="w-full mt-2 border rounded-lg px-3 py-2"
            value={form.deployment}
            onChange={(e) =>
              handleChange(
                "deployment",
                e.target.value
              )
            }
          >

            <option value="">
              Select Deployment
            </option>

            {deployments.map((d) => (
              <option
                key={d._id}
                value={d._id}
              >
                {d.deploymentNo}
              </option>
            ))}

          </select>

        </div>

        <div>

          <label className="text-sm font-medium">
            Attendance Date
          </label>

          <input
            type="date"
            className="w-full mt-2 border rounded-lg px-3 py-2"
            value={form.attendanceDate}
            onChange={(e) =>
              handleChange(
                "attendanceDate",
                e.target.value
              )
            }
          />

        </div>

        <div>

          <label className="text-sm font-medium">
            Check In
          </label>

          <input
            type="datetime-local"
            className="w-full mt-2 border rounded-lg px-3 py-2"
            value={form.checkIn}
            onChange={(e) =>
              handleChange(
                "checkIn",
                e.target.value
              )
            }
          />

        </div>

        <div>

          <label className="text-sm font-medium">
            Attendance Mode
          </label>

          <select
            className="w-full mt-2 border rounded-lg px-3 py-2"
            value={form.attendanceMode}
            onChange={(e) =>
              handleChange(
                "attendanceMode",
                e.target.value
              )
            }
          >

            <option>Manual</option>

            <option>QR</option>

            <option>Biometric</option>

            <option>Mobile GPS</option>

          </select>

        </div>

        <div>

          <label className="text-sm font-medium">
            Status
          </label>

          <select
            className="w-full mt-2 border rounded-lg px-3 py-2"
            value={form.status}
            onChange={(e) =>
              handleChange(
                "status",
                e.target.value
              )
            }
          >

            <option>Present</option>

            <option>Absent</option>

            <option>Half Day</option>

            <option>Leave</option>

            <option>Holiday</option>

            <option>Week Off</option>

          </select>

        </div>

      </div>

      <div>

        <label className="text-sm font-medium">
          Remarks
        </label>

        <textarea
          rows={4}
          className="w-full mt-2 border rounded-lg px-3 py-2"
          value={form.remarks}
          onChange={(e) =>
            handleChange(
              "remarks",
              e.target.value
            )
          }
        />

      </div>

      <div className="flex justify-end">

        <button
          disabled={loading}
          className="bg-[#0D3B8E] hover:bg-[#0b3277] text-white rounded-lg px-6 py-2"
        >
          {loading
            ? "Saving..."
            : "Save Attendance"}
        </button>

      </div>

    </form>
  );
}