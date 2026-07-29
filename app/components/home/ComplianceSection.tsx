"use client";

import { BadgeCheck, ShieldCheck } from "lucide-react";

const compliances = [
  "PF Registration",
  "ESIC Registration",
  "Labour License",
  "ISO Certification",
  "MSME Registration",
  "GST Registration",
];

export default function ComplianceSection() {
  return (
    <section className=" bg-[#F8FAFC]
      border
      border-[#1D4ED8]
      rounded-b-2xl
      py-10">

      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="text-center mb-10">

          <span
            className="
            inline-flex
            items-center
            rounded-full
            bg-[#0D3B8E]
            px-5
            py-2
            text-sm
            font-semibold
            text-white
            "
          >
            COMPLIANCE & TRUST
          </span>

          <h2
            className="
            mt-5
            text-4xl
            md:text-5xl
            font-bold
            text-[#0D3B8E]
            "
          >
            Fully Compliant Organization
          </h2>

          <div className="flex justify-center mt-5">

            <span className="h-[2px] w-60 bg-[#0D3B8E]/30 rounded-full"></span>

            <span className="mx-3 h-3 w-3 rounded-full bg-[#0D3B8E]"></span>

            <span className="h-[2px] w-60 bg-[#0D3B8E]/30 rounded-full"></span>

          </div>

        </div>

        {/* Main Card */}

        <div
          className="    "
        >

          {/* List */}

          <div className="">

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

              {compliances.map((item) => (

                <div
                  key={item}
                  className="
                  group

                  flex
                  items-center
                  justify-between

                  rounded-2xl
                  bg-white
                  border
                  border-[#E8EEF7]
                  shadow-[0_15px_45px_rgba(15,23,42,.06)]
                  px-6
                  py-5

                  transition-all
                  duration-300
                  hover:border-[#0D3B8E]
                  "
                >

                  <div className="flex items-center gap-4">

                    <div
                      className="
                      h-12
                      w-12

                      rounded-xl

                      bg-[#EEF4FF]

                      flex
                      items-center
                      justify-center

                      group-hover:bg-[#0D3B8E]

                      transition
                      "
                    >

                      <BadgeCheck
                        size={22}
                        className="
                        text-[#0D3B8E]
                        group-hover:text-white
                        "
                      />

                    </div>

                    <span
                      className="
                      font-semibold
                      text-[#1E293B]
                      "
                    >
                      {item}
                    </span>

                  </div>

                  <span
                    className="
                    text-sm
                    font-semibold
                    text-emerald-600
                    "
                  >
                    Verified
                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}