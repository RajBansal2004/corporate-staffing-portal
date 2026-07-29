"use client";

import PageBanner from "@/app/components/PageBanner";
import {
  Fingerprint,
  BadgeCheck,
  FileText,
  Award,
  Building2,
  Receipt,
  Store,
  Files,
  ShieldCheck,
} from "lucide-react";

export default function CompliancePage() {
  const certifications = [
    {
      title: "PF Registration",
      icon: Fingerprint,
    },
    {
      title: "ESIC Registration",
      icon: BadgeCheck,
    },
    {
      title: "Labour License",
      icon: FileText,
    },
    {
      title: "ISO Certification",
      icon: Award,
    },
    {
      title: "MSME Registered",
      icon: Building2,
    },
    {
      title: "GST Registration",
      icon: Receipt,
    },
    {
      title: "Shop & Establishment",
      icon: Store,
    },
    {
      title: "Other Certificates",
      icon: Files,
    },
  ];

  return (
    <div className="min-h-screen">
      <PageBanner
        title="Compliance & Certifications"
        image="/about-image.jpg"
        description="Our certifications and compliance standards reflect our commitment to quality, operational excellence, legal compliance and trusted workforce management services."
        breadcrumbs={[
          {
            label: "Home",
            href: "/",
          },
          {
            label: "Certifications",
          },
        ]}
      />

      <div className="max-w-7xl mx-auto px-5 py-10">

        <div
          className="
    grid
    grid-cols-1
    sm:grid-cols-2
    lg:grid-cols-3
    xl:grid-cols-4
    gap-6
    "
        >

          {certifications.map((item, index) => {

            const Icon = item.icon;

            return (

              <div
                key={index}
                className="
          group
          relative
          overflow-hidden

          rounded-2xl

          border
          border-slate-400
          shadow-lg
          bg-white

          p-7

          transition-all
          duration-300

          hover:-translate-y-2
          hover:border-[#0D3B8E]
          hover:shadow-[0_18px_45px_rgba(13,59,142,.10)]
          "
              >

                {/* Top Accent */}

                <div
                  className="
            absolute
            top-0
            left-0

            h-1
            w-full

            bg-[#0D3B8E]

            scale-x-0

            origin-left

            transition-transform
            duration-500

            group-hover:scale-x-100
            "
                />

                {/* Icon */}

                <div
                  className="
            mx-auto

            flex
            h-18
            w-18

            items-center
            justify-center

            rounded-full

            bg-[#EEF4FF]

            transition-all
            duration-300

            group-hover:bg-[#0D3B8E]
            "
                >

                  <Icon
                    size={34}
                    strokeWidth={1.7}
                    className="
              text-[#0D3B8E]

              transition-all
              duration-300

              group-hover:text-white
              "
                  />

                </div>

                {/* Title */}

                <h3
                  className="
            mt-4

            text-lg

            font-bold

            leading-7

            text-[#1E293B]
            text-center

            min-h-[56px]
            "
                >
                  {item.title}
                </h3>


                <div className="flex justify-center">

                  <button
                    className="
    inline-flex
    items-center
    gap-2

    rounded-lg

    border
    border-[#D7E6FF]

    px-5
    py-2.5

    text-sm
    font-semibold

    text-[#0D3B8E]

    transition-all
    duration-300

    hover:bg-[#0D3B8E]
    hover:text-white
    "
                  >
                    View Certificate

                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>

                  </button>

                </div>

              </div>

            );

          })}

        </div>

      </div>
      <div className=" max-w-9xl mx-auto   bg-[#0D3B8E]     py-8  " >
        <div
          className="
              flex
              flex-col
              md:flex-row
              items-center
              justify-start     
              gap-4
              text-center
              px-12
              "
        >
          <ShieldCheck
            size={150}
            strokeWidth={1}
            className="text-white"
          />

          <div>
            <h3
              className="
                  text-white
                  text-[16px]
                  font-semibold
                  "
            >
              We are 100% Compliant with all Statutory Requirements
            </h3>

            <p
              className="
                  text-white/80
                  text-sm
                  mt-1
                  "
            >
              Your business is safe with us.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}