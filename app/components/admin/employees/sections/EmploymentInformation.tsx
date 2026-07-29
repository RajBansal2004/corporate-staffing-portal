"use client";

import { BriefcaseBusiness } from "lucide-react";
import { useFormContext } from "react-hook-form";
import type { EmployeeFormValues } from "../../../../schemas/employeeSchema";
export default function EmploymentInformation() {
  const {
    register,
    formState: { errors },
  } = useFormContext<EmployeeFormValues>();
  return (
    <div className="bg-white rounded-3xl border border-[#E7EDF6] shadow-sm overflow-hidden">

      {/* Header */}

      <div className="flex items-center gap-3 px-8 py-5 border-b border-[#EEF2F7] bg-[#FBFCFE]">

        <div className="w-11 h-11 rounded-2xl bg-[#EEF4FF] flex items-center justify-center">

          <BriefcaseBusiness
            size={20}
            className="text-[#0D3B8E]"
          />

        </div>

        <div>

          <h2 className="text-[20px] font-semibold text-[#111827]">
            Employment Information
          </h2>

          <p className="text-sm text-[#667085] mt-1">
            Official employment details of employee.
          </p>

        </div>

      </div>

      {/* Body */}

      <div className="p-8">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Employee Type */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Employee Type
            </label>

            <select {...register("employeeType")} className="w-full h-12 rounded-xl border border-[#E4E7EC] px-4 bg-white outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10">

              <option value="">Select Employee Type</option>

              <option value="Permanent">Permanent</option>

              <option value="Contract">Contract</option>

              <option value="Intern">Intern</option>

              <option value="Temporary">Temporary</option>

            </select>
            {
              errors.employeeType && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.employeeType.message}
                </p>
              )
            }
          </div>

          {/* Branch */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Branch
            </label>

            <select {...register("branch")} className="w-full h-12 rounded-xl border border-[#E4E7EC] px-4 bg-white outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10">

              <option value="">Select Branch</option>

              <option value="Bhopal">Bhopal</option>

              <option value="Delhi">Delhi</option>

              <option value="Noida">Noida</option>

            </select>
            {
              errors.branch && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.branch.message}
                </p>
              )
            }
          </div>

          {/* Department */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Department
            </label>

            <select {...register("department")} className="w-full h-12 rounded-xl border border-[#E4E7EC] px-4 bg-white outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10">

              <option value="">Select Department</option>

              <option value="HR">HR</option>

              <option value="Accounts">Accounts</option>

              <option value="Operations">Operations</option>

              <option value="Security">Security</option>

            </select>
            {
              errors.department && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.department.message}
                </p>
              )
            }

          </div>

          {/* Designation */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Designation
            </label>

            <select {...register("designation")} className="w-full h-12 rounded-xl border border-[#E4E7EC] px-4 bg-white outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10">

              <option value="">Select Designation</option>

              <option value="Manager">Manager</option>

              <option value="Executive">Executive</option>

              <option value="Supervisor">Supervisor</option>

            </select>
            {
              errors.designation && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.designation.message}
                </p>
              )
            }

          </div>

          {/* Reporting Manager */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Reporting Manager
            </label>

            <select {...register("reportingManager")} className="w-full h-12 rounded-xl border border-[#E4E7EC] px-4 bg-white outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10">

              <option value="">Select Manager</option>

              <option value="Rahul Sharma">Rahul Sharma</option>

              <option value="Govind Gurjar">Govind Gurjar</option>

            </select>
            {
              errors.reportingManager && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.reportingManager.message}
                </p>
              )
            }
          </div>

          {/* Joining Date */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Date of Joining
            </label>

            <input
              {...register("joiningDate")}
              type="date"
              className="w-full h-12 rounded-xl border border-[#E4E7EC] px-4 outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10"
            />
            {
              errors.joiningDate && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.joiningDate.message}
                </p>
              )
            }
          </div>

          {/* Probation */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Probation Period
            </label>

            <select {...register("probation")} className="w-full h-12 rounded-xl border border-[#E4E7EC] px-4 bg-white outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10">
              <option value="">Select</option>
              <option value="3 Months">3 Months</option>

              <option value="6 Months">6 Months</option>

              <option value="12 Months">12 Months</option>

            </select>

          </div>

          {/* Shift */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Shift
            </label>

            <select {...register("shift")} className="w-full h-12 rounded-xl border border-[#E4E7EC] px-4 bg-white outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10">
              <option value="">Select Shift</option>

              <option value="General Shift">General Shift</option>

              <option value="Morning">Morning</option>

              <option value="Evening">Evening</option>

              <option value="Night">Night</option>

            </select>

          </div>

          {/* Status */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Employment Status
            </label>

            <select {...register("status")} className="w-full h-12 rounded-xl border border-[#E4E7EC] px-4 bg-white outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10">

              <option value="Active">Active</option>

              <option value="Inactive">Inactive</option>

            </select>

          </div>

          {/* Office */}

          <div className="lg:col-span-3">

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Work Location
            </label>

            <input
              {...register("workLocation")}
              placeholder="Work location"
              className="w-full h-12 rounded-xl border border-[#E4E7EC] px-4 outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10"
            />
            {
              errors.workLocation && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.workLocation.message}
                </p>
              )
            }
          </div>

        </div>

      </div>

    </div>
  );
}