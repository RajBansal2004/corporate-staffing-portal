"use client";

import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (<section className="relative overflow-hidden min-h-[500px] flex py-4">

    {/* Background Image */}
    <div className="absolute inset-0">
      <Image
        src="/about-image.jpg"
        alt="Background"
        fill
        priority
        className="object-cover"
      />
    </div>

    {/* White Overlay */}
    <div
      className="
  absolute
  inset-0
  bg-gradient-to-r
  from-[#f5f7fb]
  via-[#f5f7fb]/100
  to-[#f5f7fb]/40
  "
    />
    {/* Content */}
    <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-4">

      <div className="grid lg:grid-cols-2 gap-12">

        {/* LEFT CONTENT */}
        <div>
          <h1
            className="
          text-4xl
          md:text-5xl
          xl:text-5xl
          font-bold
          leading-tight
          text-[#0B2A66]
          "
          >
            Technology-Driven
            <br />
            Manpower, Staffing &
            <br />
            Facility Management
            <br />
            Solutions
          </h1>

          <p
            className="
          mt-6
          text-[#475569]
          text-lg
          leading-8
          max-w-2xl
          "
          >
            End-to-End Human Capital, Facility Management,
            Recruitment, Payroll & Compliance Solutions for
            Corporate, Industrial and Government Organizations.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">

            <Link
              href="/contact-us"
              className="
    inline-flex h-12 items-center justify-center
    rounded-xl bg-[#0D3B8E] px-8
    font-semibold text-white
    shadow-lg shadow-[#0D3B8E]/20
    hover:scale-105
    transition-all
  "
            >
              Request Consultation
            </Link>

            <button
              className="
            h-12
            px-8
            rounded-xl
            border
            border-[#0D3B8E]
            text-[#0D3B8E]
            font-semibold
            bg-white/70
            backdrop-blur-sm
            hover:bg-white
            transition-all
            "
            >
              Post Requirement
            </button>

          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center lg:justify-end">

          <div
            className="
          relative
          overflow-hidden
          "
          >
            <Image
              src="/heros.png"
              alt="Corporate Team"
              width={650}
              height={550}
              priority
              className="
            object-contain
            w-full
            max-w-[650px]
            h-auto
            "
            />
          </div>

        </div>

      </div>

    </div>
  </section>

  );
}
