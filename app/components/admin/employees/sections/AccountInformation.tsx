"use client";

import { ShieldCheck } from "lucide-react";
import { useFormContext } from "react-hook-form";
import type { EmployeeFormValues } from "../../../../schemas/employeeSchema";
export default function AccountInformation() {
  const {
    register,
    formState: { errors },
  } = useFormContext<EmployeeFormValues>();
  return (
    <div className="bg-white rounded-3xl border border-[#E7EDF6] shadow-sm overflow-hidden">

      {/* Header */}

      <div className="flex items-center gap-3 px-8 py-5 border-b border-[#EEF2F7] bg-[#FBFCFE]">

        <div className="w-11 h-11 rounded-2xl bg-[#EEF4FF] flex items-center justify-center">

          <ShieldCheck
            size={20}
            className="text-[#0D3B8E]"
          />

        </div>

        <div>

          <h2 className="text-[20px] font-semibold text-[#111827]">
            Account Information
          </h2>

          <p className="text-sm text-[#667085] mt-1">
            Employee login credentials and access permissions.
          </p>

        </div>

      </div>

      {/* Body */}

      <div className="p-8">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Username */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Username
            </label>

            <input
              type="text"
              placeholder="john.doe"
              {...register("username")}
              className="
w-full
h-12
rounded-xl
border
border-[#E4E7EC]
px-4
outline-none
transition-all
focus:border-[#0D3B8E]
focus:ring-4
focus:ring-[#0D3B8E]/10"
            />

            {
              errors.username && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.username.message}
                </p>
              )
            }

          </div>

          {/* Email Login */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Login Email
            </label>

            <input
              type="email"
              placeholder="john@email.com"
              {...register("loginEmail")}
              className="
w-full
h-12
rounded-xl
border
border-[#E4E7EC]
px-4
outline-none
transition-all
focus:border-[#0D3B8E]
focus:ring-4
focus:ring-[#0D3B8E]/10"
            />

            {
              errors.loginEmail && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.loginEmail.message}
                </p>
              )
            }

          </div>

          {/* Role */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Employee Role
            </label>

            <select
              {...register("role")}
              className="
w-full
h-12
rounded-xl
border
border-[#E4E7EC]
bg-white
px-4
outline-none
transition-all
focus:border-[#0D3B8E]
focus:ring-4
focus:ring-[#0D3B8E]/10"
            >

              <option value="Employee">
                Employee
              </option>

              <option value="HR">
                HR
              </option>

              <option value="Manager">
                Manager
              </option>

              <option value="Branch Manager">
                Branch Manager
              </option>

              <option value="Admin">
                Admin
              </option>

            </select>

            {
              errors.role && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.role.message}
                </p>
              )
            }

          </div>

          {/* Password */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="********"
              {...register("password")}
              className="
w-full
h-12
rounded-xl
border
border-[#E4E7EC]
px-4
outline-none
transition-all
focus:border-[#0D3B8E]
focus:ring-4
focus:ring-[#0D3B8E]/10"
            />

            {
              errors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.password.message}
                </p>
              )
            }

          </div>

          {/* Confirm */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Confirm Password
            </label>

            <input
              type="password"
              placeholder="********"
              {...register("confirmPassword")}
              className="
w-full
h-12
rounded-xl
border
border-[#E4E7EC]
px-4
outline-none
transition-all
focus:border-[#0D3B8E]
focus:ring-4
focus:ring-[#0D3B8E]/10"
            />

            {
              errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.confirmPassword.message}
                </p>
              )
            }

          </div>

          {/* Status */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Account Status
            </label>

            <select
              {...register("status")}
              className="
w-full
h-12
rounded-xl
border
border-[#E4E7EC]
bg-white
px-4
outline-none
transition-all
focus:border-[#0D3B8E]
focus:ring-4
focus:ring-[#0D3B8E]/10"
            >

              <option value="Active">
                Active
              </option>

              <option value="Inactive">
                Inactive
              </option>

            </select>

          </div>

        </div>

        {/* Permissions */}

        <div className="mt-10">

          <h3 className="text-lg font-semibold text-[#111827] mb-5">
            Login Permissions
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

            {[
              "Dashboard Access",
              "Attendance Access",
              "Payroll Access",
              "Documents Access",
              "Leave Management",
              "Profile Update",
              "Download Payslip",
              "Mobile App Access",
            ].map((item) => (

              <label
                key={item}
                className="
                flex
                items-center
                gap-3

                rounded-xl

                border
                border-[#E4E7EC]

                p-4

                hover:bg-[#F8FAFF]

                cursor-pointer

                transition
                "
              >
                <input
                  type="checkbox"
                  className="h-5 w-5 accent-[#0D3B8E]"
                />

                <span className="text-sm text-[#344054]">
                  {item}
                </span>

              </label>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
}