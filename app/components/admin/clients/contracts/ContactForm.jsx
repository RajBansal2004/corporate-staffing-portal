"use client";

import { FormProvider, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { contactSchema } from "../../../../schemas/contact.schema";

export default function ContactForm({

  defaultValues,

  onSubmit,

  loading,

}) {

  const methods = useForm({

    resolver: zodResolver(contactSchema),

    defaultValues: defaultValues || {

      name: "",

      designation: "",

      department: "",

      email: "",

      mobile: "",

      whatsapp: "",

      isPrimary: false,

    },

  });

  const {

    register,

    handleSubmit,

    formState: { errors },

  } = methods;

  return (

    <FormProvider {...methods}>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6"
      >

        {/* Name */}

        <div>

          <label className="mb-2 block text-sm font-semibold">

            Contact Name

          </label>

          <input

            {...register("name")}

            className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-[#0D3B8E] focus:outline-none"

            placeholder="Enter contact name"

          />

          {errors.name && (

            <p className="mt-1 text-xs text-red-500">

              {errors.name.message}

            </p>

          )}

        </div>

        {/* Designation */}

        <div>

          <label className="mb-2 block text-sm font-semibold">

            Designation

          </label>

          <input

            {...register("designation")}

            className="w-full rounded-xl border border-slate-300 px-4 py-3"

            placeholder="HR Manager"

          />

        </div>

        {/* Department */}

        <div>

          <label className="mb-2 block text-sm font-semibold">

            Department

          </label>

          <input

            {...register("department")}

            className="w-full rounded-xl border border-slate-300 px-4 py-3"

            placeholder="Human Resource"

          />

        </div>

        {/* Email */}

        <div>

          <label className="mb-2 block text-sm font-semibold">

            Email

          </label>

          <input

            type="email"

            {...register("email")}

            className="w-full rounded-xl border border-slate-300 px-4 py-3"

            placeholder="contact@company.com"

          />

          {errors.email && (

            <p className="mt-1 text-xs text-red-500">

              {errors.email.message}

            </p>

          )}

        </div>

        {/* Mobile */}

        <div>

          <label className="mb-2 block text-sm font-semibold">

            Mobile

          </label>

          <input

            {...register("mobile")}

            className="w-full rounded-xl border border-slate-300 px-4 py-3"

            placeholder="9876543210"

          />

          {errors.mobile && (

            <p className="mt-1 text-xs text-red-500">

              {errors.mobile.message}

            </p>

          )}

        </div>

        {/* Whatsapp */}

        <div>

          <label className="mb-2 block text-sm font-semibold">

            Whatsapp

          </label>

          <input

            {...register("whatsapp")}

            className="w-full rounded-xl border border-slate-300 px-4 py-3"

            placeholder="9876543210"

          />

        </div>

        {/* Primary */}

        <label className="flex items-center gap-3">

          <input

            type="checkbox"

            {...register("isPrimary")}

            className="h-5 w-5 rounded"

          />

          <span className="font-medium">

            Primary Contact

          </span>

        </label>

        {/* Buttons */}

        <div className="flex justify-end gap-3">

          <button

            type="submit"

            disabled={loading}

            className="rounded-xl bg-[#0D3B8E] px-6 py-3 font-semibold text-white hover:bg-[#082F74]"

          >

            {loading ? "Saving..." : "Save Contact"}

          </button>

        </div>

      </form>

    </FormProvider>

  );

}