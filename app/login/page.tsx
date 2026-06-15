"use client";

import Image from "next/image";
import Link from "next/link";

export default function EmployeeLoginPage() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/team.jpg" // same office image
          alt="Background"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* White Overlay */}
      <div className="absolute inset-0 bg-white/65 backdrop-blur-[2px]" />

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md px-5">
        <div
          className="
          bg-white/100
          backdrop-blur-xl
          border border-white/50
          shadow-[0_8px_40px_rgba(15,23,42,0.12)]
          rounded-2xl
          p-8
          "
        >

          {/* Heading */}
          <h1 className="text-center text-[#0B2A66] font-bold text-2xl">
            Employee Login
          </h1>

          <p className="text-center text-gray-500 text-sm mt-2 mb-8">
            Welcome Back
          </p>

          {/* Form */}
          <form className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">
                Employee ID
              </label>

              <input
                type="text"
                placeholder="Enter Employee ID"
                className="
                w-full
                h-12
                rounded-lg
                border border-[#D9E2F2]
                bg-white/80
                px-4
                outline-none
                focus:border-[#0D3B8E]
                focus:ring-4
                focus:ring-[#0D3B8E]/10
                "
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter Password"
                className="
                w-full
                h-12
                rounded-lg
                border border-[#D9E2F2]
                bg-white/80
                px-4
                outline-none
                focus:border-[#0D3B8E]
                focus:ring-4
                focus:ring-[#0D3B8E]/10
                "
              />
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                className="
                text-[#0D3B8E]
                text-sm
                hover:underline
                "
              >
                Forgot Password?
              </button>
            </div>

            <Link
              href="/employee/dashboard"
              className="
  w-full
  h-12
  rounded-lg
  bg-[#0D3B8E]
  text-white
  font-semibold
  hover:bg-[#082D73]
  transition
  flex
  items-center
  justify-center
  "
            >
              Login
            </Link>
          </form>

          {/* Footer */}
          <p className="text-center text-xs text-gray-500 mt-6">
            Need Help? Contact HR Department
          </p>
        </div>
      </div>
    </section>
  );
}