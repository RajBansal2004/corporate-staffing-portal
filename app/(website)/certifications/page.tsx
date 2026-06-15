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
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Compliance" },
        ]}
      />

      <div className="max-w-7xl mx-auto">
        <div className="bg-white overflow-hidden">
          {/* Cards Section */}
          <div className="p-4 lg:p-8">
            <div
              className="
              grid
              grid-cols-2
              lg:grid-cols-4
              gap-4
              "
            >
              {certifications.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="
                    border
                    border-[#E2E8F0]
                    rounded-md
                    bg-white
                    text-center
                    py-6
                    px-3
                    hover:shadow-md
                    transition-all
                    duration-300
                    "
                  >
                    <div
                      className="
                      w-14
                      h-14
                      mx-auto
                      rounded-full
                      border
                      border-[#D9E2F2]
                      flex
                      items-center
                      justify-center
                      "
                    >
                      <Icon
                        size={28}
                        strokeWidth={1.7}
                        className="text-[#0D3B8E]"
                      />
                    </div>

                    <h3
                      className="
                      mt-4
                      text-[13px]
                      font-medium
                      text-[#374151]
                      min-h-[36px]
                      "
                    >
                      {item.title}
                    </h3>

                    <button
                      className="
                      mt-2
                      text-[12px]
                      text-[#0D3B8E]
                      hover:underline
                      "
                    >
                      View / Download
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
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