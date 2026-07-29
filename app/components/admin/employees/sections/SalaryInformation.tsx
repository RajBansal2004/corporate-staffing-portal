"use client";

import { IndianRupee } from "lucide-react";
import { useFormContext } from "react-hook-form";
import type { EmployeeFormValues } from "../../../../schemas/employeeSchema";

export default function SalaryInformation() {
  const {
    register,
    formState: { errors },
  } = useFormContext<EmployeeFormValues>();
  return (
    <div className="bg-white rounded-3xl border border-[#E7EDF6] shadow-sm overflow-hidden">

      {/* Header */}

      <div className="flex items-center gap-3 px-8 py-5 border-b border-[#EEF2F7] bg-[#FBFCFE]">

        <div className="w-11 h-11 rounded-2xl bg-[#EEF4FF] flex items-center justify-center">
          <IndianRupee
            size={20}
            className="text-[#0D3B8E]"
          />
        </div>

        <div>
          <h2 className="text-[20px] font-semibold text-[#111827]">
            Salary Information
          </h2>

          <p className="text-sm text-[#667085] mt-1">
            Employee payroll and bank details.
          </p>
        </div>

      </div>

      {/* Body */}

      <div className="p-8">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Basic Salary */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Basic Salary
            </label>

            <input
              type="number"
              placeholder="25000"
              {...register("basicSalary", {
                valueAsNumber: true
              })}
              className="
w-full
h-12
rounded-xl
border
border-[#E4E7EC]
px-4
outline-none
focus:border-[#0D3B8E]
focus:ring-4
focus:ring-[#0D3B8E]/10"
            />

            {
              errors.basicSalary && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.basicSalary.message}
                </p>
              )
            }

          </div>

          {/* Gross Salary */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Gross Salary
            </label>

            <input
              type="number"
              placeholder="35000"
              {...register("grossSalary", {
                valueAsNumber: true
              })}
              className="
w-full
h-12
rounded-xl
border
border-[#E4E7EC]
px-4
outline-none
focus:border-[#0D3B8E]
focus:ring-4
focus:ring-[#0D3B8E]/10"
            />

            {
              errors.grossSalary && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.grossSalary.message}
                </p>
              )
            }

          </div>

          {/* Payment Mode */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Payment Mode
            </label>

            <select
              {...register("paymentMode")}
              className="
w-full
h-12
rounded-xl
border
border-[#E4E7EC]
px-4
bg-white
outline-none
focus:border-[#0D3B8E]
focus:ring-4
focus:ring-[#0D3B8E]/10"
            >

              <option value="">Select Payment Mode</option>

              <option value="Bank Transfer">
                Bank Transfer
              </option>

              <option value="Cash">
                Cash
              </option>

              <option value="Cheque">
                Cheque
              </option>

            </select>

            {
              errors.paymentMode && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.paymentMode.message}
                </p>
              )
            }

          </div>

          {/* PF */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              PF Number
            </label>

            <input
              placeholder="PFXXXXXXXX"
              {...register("pfNumber")}
              className="
w-full
h-12
rounded-xl
border
border-[#E4E7EC]
px-4
outline-none
focus:border-[#0D3B8E]
focus:ring-4
focus:ring-[#0D3B8E]/10"
            />

          </div>

          {/* ESIC */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              ESIC Number
            </label>

            <input
              placeholder="ESICXXXXXXXX"
              {...register("esicNumber")}
              className="
w-full
h-12
rounded-xl
border
border-[#E4E7EC]
px-4
outline-none
focus:border-[#0D3B8E]
focus:ring-4
focus:ring-[#0D3B8E]/10"
            />

          </div>

          {/* UAN */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              UAN Number
            </label>

            <input
              placeholder="100000000000"
              {...register("uanNumber")}
              className="
w-full
h-12
rounded-xl
border
border-[#E4E7EC]
px-4
outline-none
focus:border-[#0D3B8E]
focus:ring-4
focus:ring-[#0D3B8E]/10"
            />

          </div>

        </div>

        {/* Divider */}

        <div className="my-8 border-t border-[#EEF2F7]" />

        <h3 className="text-lg font-semibold text-[#111827] mb-6">
          Bank Details
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Bank */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Bank Name
            </label>

            <input
              placeholder="State Bank of India"
              {...register("bankName")}
              className="
w-full
h-12
rounded-xl
border
border-[#E4E7EC]
px-4
outline-none
focus:border-[#0D3B8E]
focus:ring-4
focus:ring-[#0D3B8E]/10"
            />

          </div>

          {/* Holder */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Account Holder
            </label>

          <input
placeholder="Account Holder"
{...register("accountHolder")}
className="
w-full
h-12
rounded-xl
border
border-[#E4E7EC]
px-4
outline-none
focus:border-[#0D3B8E]
focus:ring-4
focus:ring-[#0D3B8E]/10"
/>

          </div>

          {/* Account */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Account Number
            </label>

           <input
placeholder="XXXXXXXXXXXX"
{...register("accountNumber")}
className="
w-full
h-12
rounded-xl
border
border-[#E4E7EC]
px-4
outline-none
focus:border-[#0D3B8E]
focus:ring-4
focus:ring-[#0D3B8E]/10"
/>

          </div>

          {/* IFSC */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              IFSC Code
            </label>

            <input
            {...register("ifsc")}
              placeholder="SBIN000000"
              className="w-full h-12 rounded-xl border border-[#E4E7EC] px-4 outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10"
            />

          </div>

          {/* Branch */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Branch Name
            </label>

            <input
            {...register("bankBranch")}
              placeholder="Bhopal Branch"
              className="w-full h-12 rounded-xl border border-[#E4E7EC] px-4 outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10"
            />

          </div>

          {/* Salary Cycle */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Salary Cycle
            </label>

       <select
{...register("salaryCycle")}
className="
w-full
h-12
rounded-xl
border
border-[#E4E7EC]
px-4
bg-white
outline-none
focus:border-[#0D3B8E]
focus:ring-4
focus:ring-[#0D3B8E]/10"
>

<option value="Monthly">
Monthly
</option>

<option value="Weekly">
Weekly
</option>

<option value="Daily">
Daily
</option>

</select>

          </div>

        </div>

      </div>

    </div>
  );
}