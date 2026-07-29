"use client";

import {
  User,
  Camera,
} from "lucide-react";
import { useFormContext } from "react-hook-form";
import type { EmployeeFormValues } from "../../../../schemas/employeeSchema";

interface Props {
  files: any;
  setFiles: any;
}

export default function PersonalInformation({
  files,
  setFiles
}: Props) {
  const {
    register,
    formState: { errors },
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
          <User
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
            Personal Information
          </h2>

          <p className="text-sm text-[#667085] mt-1">
            Basic employee information.
          </p>

        </div>

      </div>

      {/* Body */}

      <div className="p-8">

        <div className="grid lg:grid-cols-4 gap-8">

          {/* Photo */}

          <div className="lg:col-span-1">

            <label className="text-sm font-medium text-[#344054]">
              Employee Photo
            </label>

            <div
              className="
  mt-3
  w-full
  h-[250px]
  rounded-2xl
  border-2
  border-dashed
  border-[#D6E4FF]
  bg-[#F8FBFF]
  flex
  flex-col
  items-center
  justify-center
  hover:border-[#0D3B8E]
  transition
  "
            >

              {files.employeeProfile ? (

                <>
                  <img
                    src={URL.createObjectURL(files.employeeProfile)}
                    alt="Profile"
                    className="w-28 h-28 rounded-full object-cover border mb-4"
                  />

                  <label
                    className="
        px-5
        h-10
        flex
        items-center
        justify-center
        rounded-xl
        bg-[#0D3B8E]
        text-white
        cursor-pointer
        "
                  >
                    Change Photo

                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {

                        const file = e.target.files?.[0];

                        if (!file) return;

                        setFiles((prev:any) => ({
                          ...prev,
                          employeeProfile: file,
                        }));

                      }}
                    />

                  </label>

                </>

              ) : (

                <>

                  <div className="w-20 h-20 rounded-full bg-white shadow flex items-center justify-center">

                    <Camera
                      size={34}
                      className="text-[#0D3B8E]"
                    />

                  </div>

                  <h4 className="mt-5 font-semibold">
                    Upload Photo
                  </h4>

                  <p className="text-sm mt-2 text-center">
                    PNG JPG
                    <br />
                    Maximum 2MB
                  </p>

                  <label
                    className="
        mt-5
        px-5
        h-10
        flex
        items-center
        justify-center
        rounded-xl
        bg-[#0D3B8E]
        text-white
        cursor-pointer
        "
                  >
                    Choose File

                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {

                        const file = e.target.files?.[0];

                        if (!file) return;

                        setFiles((prev:any) => ({
                          ...prev,
                          employeeProfile: file,
                        }));

                      }}
                    />

                  </label>

                </>

              )}

            </div>

          </div>

          {/* Fields */}

          <div className="lg:col-span-3">

            <div className="grid md:grid-cols-2 gap-6">

              {/* Employee ID */}

              <div>

                <label className="block text-sm font-medium text-[#344054] mb-2">
                  Employee ID
                </label>

                <input
                  {...register("employeeCode")}
                  placeholder="EMP001"
                  className=" w-full h-12 rounded-xl border border-[#E4E7EC]
                  px-4
                  outline-none
                  focus:border-[#0D3B8E]
                  focus:ring-4
                  focus:ring-[#0D3B8E]/10
                  "
                />
                {errors.employeeCode && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.employeeCode.message}
                  </p>
                )}

              </div>

              {/* First Name */}

              <div>

                <label className="block text-sm font-medium text-[#344054] mb-2">
                  First Name
                </label>

                <input
                  {...register("firstName")}
                  placeholder="firsName"
                  className="w-full h-12 rounded-xl border border-[#E4E7EC] px-4 outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10"
                />
                {errors.firstName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              {/* Last Name */}

              <div>

                <label className="block text-sm font-medium text-[#344054] mb-2">
                  Last Name
                </label>

                <input
                  {...register("lastName")}
                  placeholder="lastName"
                  className="w-full h-12 rounded-xl border border-[#E4E7EC] px-4 outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.lastName.message}
                  </p>
                )}

              </div>

              {/* Gender */}

              <div>

                <label className="block text-sm font-medium text-[#344054] mb-2">
                  Gender
                </label>

                <select
                  {...register("gender")}
                  className="
                  w-full
                  h-12
                  rounded-xl
                  border
                  border-[#E4E7EC]
                  px-4
                  appearance-none
                  outline-none
                  focus:border-[#0D3B8E]
                  focus:ring-4
                  focus:ring-[#0D3B8E]/10
                  "
                >
                  <option value="">Select Gender</option>

                  <option value="Male">Male</option>

                  <option value="Female">Female</option>

                  <option value="Other">Other</option>

                </select>
                {errors.gender && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.gender.message}
                  </p>
                )}

              </div>

              {/* DOB */}

              <div>

                <label className="block text-sm font-medium text-[#344054] mb-2">
                  Date of Birth
                </label>

                <input
                  {...register("dob")}
                  type="date"
                  className="w-full h-12 rounded-xl border border-[#E4E7EC] px-4 outline-none focus:border-[#0D3B8E] focus:ring-4 focus:ring-[#0D3B8E]/10"
                />
                {errors.dob && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.dob.message}
                  </p>
                )}
              </div>

              {/* Marital */}

              <div>

                <label className="block text-sm font-medium text-[#344054] mb-2">
                  Marital Status
                </label>

                <select {...register("maritalStatus")} className="w-full h-12 rounded-xl border border-[#E4E7EC] px-4 outline-none">

                  <option value="">Select</option>

                  <option>Single</option>

                  <option>Married</option>

                </select>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}