"use client";

import { Phone } from "lucide-react";
import { useFormContext } from "react-hook-form";
import type { EmployeeFormValues } from "../../../../schemas/employeeSchema";
export default function ContactInformation() {
  const {

    register,

    formState: { errors }

  } = useFormContext<EmployeeFormValues>();
  return (
    <div
      className="
      bg-white
      rounded-3xl
      border
      border-[#E7EDF6]
      shadow-sm
      overflow-hidden
      "
    >
      {/* Header */}

      <div
        className="
        flex
        items-center
        gap-3

        px-8
        py-5

        border-b
        border-[#EEF2F7]
        bg-[#FBFCFE]
        "
      >
        <div
          className="
          w-11
          h-11

          rounded-2xl

          bg-[#EEF4FF]

          flex
          items-center
          justify-center
          "
        >
          <Phone
            size={20}
            className="text-[#0D3B8E]"
          />
        </div>

        <div>

          <h2
            className="
            text-[20px]
            font-semibold
            text-[#111827]
            "
          >
            Contact Information
          </h2>

          <p className="text-sm text-[#667085] mt-1">
            Employee contact and address details.
          </p>

        </div>

      </div>

      {/* Body */}

      <div className="p-8">

        <div className="grid md:grid-cols-2 gap-6">

          {/* Mobile */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Mobile Number
            </label>

            <input
              {...register("mobile")}
              type="tel"
              placeholder="+91 9876543210"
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
              focus:ring-[#0D3B8E]/10
              "
            />
            {
              errors.mobile && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.mobile.message}
                </p>
              )
            }

          </div>

          {/* Alternate */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Alternate Mobile
            </label>

            <input
              {...register("alternateMobile")}
              type="tel"
              placeholder="+91 9876543210"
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
              focus:ring-[#0D3B8E]/10
              "
            />

          </div>

          {/* Email */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Email Address
            </label>

            <input
              {...register("email")}
              type="email"
              placeholder="employee@email.com"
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
              focus:ring-[#0D3B8E]/10
              "
            />
            {
              errors.email && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.email.message}
                </p>
              )
            }
          </div>

          {/* Emergency */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Emergency Contact
            </label>

            <input
              {...register("emergencyContact")}
              type="tel"
              placeholder="+91 9876543210"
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
              focus:ring-[#0D3B8E]/10
              "
            />
            {
              errors.emergencyContact && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.emergencyContact.message}
                </p>
              )
            }
          </div>

          {/* Current Address */}

          <div className="md:col-span-2">

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Current Address
            </label>

            <textarea
              {...register("currentAddress")}
              rows={3}
              placeholder="Enter current address..."
              className="
              w-full
              rounded-xl
              border
              border-[#E4E7EC]
              p-4
              resize-none
              outline-none
              focus:border-[#0D3B8E]
              focus:ring-4
              focus:ring-[#0D3B8E]/10
              "
            />
            {
              errors.currentAddress && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.currentAddress.message}
                </p>
              )
            }

          </div>

          {/* Permanent */}

          <div className="md:col-span-2">

            <label className="block text-sm font-medium text-[#344054] mb-2">
              Permanent Address
            </label>

            <textarea
              rows={3}
              {...register("permanentAddress")}
              placeholder="Enter permanent address..."
              className="
              w-full
              rounded-xl
              border
              border-[#E4E7EC]
              p-4
              resize-none
              outline-none
              focus:border-[#0D3B8E]
              focus:ring-4
              focus:ring-[#0D3B8E]/10
              "
            />

          </div>

          {/* City */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              City
            </label>

            <input
            {...register("city")}
              placeholder="Enter city"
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
              focus:ring-[#0D3B8E]/10
              "
            />

          </div>

          {/* State */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              State
            </label>

            <input
            {...register("state")}
              placeholder="Enter State"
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
              focus:ring-[#0D3B8E]/10
              "
            />

          </div>

          {/* PIN */}

          <div>

            <label className="block text-sm font-medium text-[#344054] mb-2">
              PIN Code
            </label>

            <input
            {...register("pinCode")}
              placeholder="Enter pincode "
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
              focus:ring-[#0D3B8E]/10
              "
            />

          </div>

        </div>

      </div>
    </div>
  );
}