import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about our manpower, recruitment and facility management services.",
};
export default function AboutPage() {
  const timeline = [
    { year: "2005", text: "Company Founded" },
    { year: "2010", text: "Service Expansion" },
    { year: "2013", text: "PAN India Presence" },
    { year: "2016", text: "New Industry Vertical" },
    { year: "2020", text: "Digital Transformation" },
    { year: "2024", text: "Growth Milestone" },
  ];

  const leaders = [
    {
      name: "Raj Sharma",
      role: "Chairman",
    },
    {
      name: "Anita Mehta",
      role: "Managing Director",
    },
    {
      name: "Sandeep Verma",
      role: "Director - Operations",
    },
    {
      name: "Neha Kapoor",
      role: "Director - HR",
    },
  ];

  return (
    <div className="bg-[#f5f8fc]">
      <div className="px-6 md:px-14 pt-4 pb-3">

        <h1 className="
    text-[24px]
    md:text-[28px]
    font-semibold
    text-[#0D3B8E]
    leading-none
    "
        >
          About Us
        </h1>

        <div
          className="
    mt-2
    text-[12px]
    text-[#94A3B8]
    "
        >
          Home
          <span className="mx-2">›</span>
          About Us
        </div>

      </div>
      <div className="bg-white rounded-lg overflow-hidden">

        {/* COMPANY OVERVIEW */}

        <div className="px-8 lg:px-14 pb-8 pt-4">
          <div className="grid lg:grid-cols-2 gap-8">

            <div>
              <h2 className="text-[22px] font-semibold text-[#111827]">
                Company Overview
              </h2>

              <p className="text-gray-600 text-[14px] leading-7 mt-4">
                We are a leading manpower and facility
                management company providing end-to-end
                workforce solutions to organizations
                across industries.
              </p>

              <ul className="mt-6 space-y-4">

  <li className="flex items-center gap-3">
    <span className="w-2.5 h-2.5 rounded-full bg-[#0D3B8E]" />
    <span className="text-gray-700 text-sm">
      Experienced Management
    </span>
  </li>

  <li className="flex items-center gap-3">
    <span className="w-2.5 h-2.5 rounded-full bg-[#0D3B8E]" />
    <span className="text-gray-700 text-sm">
      Quality Service Delivery
    </span>
  </li>

  <li className="flex items-center gap-3">
    <span className="w-2.5 h-2.5 rounded-full bg-[#0D3B8E]" />
    <span className="text-gray-700 text-sm">
      100% Compliance
    </span>
  </li>

  <li className="flex items-center gap-3">
    <span className="w-2.5 h-2.5 rounded-full bg-[#0D3B8E]" />
    <span className="text-gray-700 text-sm">
      Customer Satisfaction
    </span>
  </li>

</ul>
            </div>

            <div>
              <Image
                src="/about-image.jpg"
                alt="office"
                width={700}
                height={450}
                className="rounded-lg border border-gray-200"
              />
            </div>

          </div>
        </div>

        {/* STATS BAR */}

        <div className="bg-[#0D3B8E] text-white py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 text-center">

            <div>
              <h3 className="text-[28px] font-bold">
                20+
              </h3>
              <p className="text-xs">
                Years Experience
              </p>
            </div>

            <div>
              <h3 className="text-[28px] font-bold">
                5000+
              </h3>
              <p className="text-xs">
                Employees Deployed
              </p>
            </div>

            <div>
              <h3 className="text-[28px] font-bold">
                150+
              </h3>
              <p className="text-xs">
                Active Clients
              </p>
            </div>

            <div>
              <h3 className="text-[28px] font-bold">
                50+
              </h3>
              <p className="text-xs">
                Locations PAN India
              </p>
            </div>

          </div>
        </div>

        {/* JOURNEY */}

        <div className="px-8 py-8">

          <h2 className="text-[20px] font-semibold mb-10">
            Our Journey
          </h2>

          <div className="relative">

            <div className="absolute top-[7px] left-0 w-full h-[2px] bg-[#0D3B8E]" />

            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 relative">

              {timeline.map((item) => (
                <div
                  key={item.year}
                  className="text-center"
                >
                  <div className="w-4 h-4 rounded-full bg-[#0D3B8E] mx-auto relative z-10 border-2 border-white" />

                  <h4 className="text-[#0D3B8E] font-semibold text-sm mt-3">
                    {item.year}
                  </h4>

                  <p className="text-[11px] text-gray-600 mt-1 leading-4">
                    {item.text}
                  </p>
                </div>
              ))}

            </div>

          </div>

        </div>

        {/* LEADERSHIP */}

        <div className="px-8 pb-10">

          <h2 className="text-[20px] font-semibold mb-6">
            Our Leadership
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

            {leaders.map((leader) => (
              <div
                key={leader.name}
                className="border border-[#d7e2f2] rounded-lg overflow-hidden bg-white"
              >

                <div className="h-[170px] bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500 text-sm">
                    Photo
                  </span>
                </div>

                <div className="p-4 text-center">

                  <h3 className="font-semibold text-[14px]">
                    {leader.name}
                  </h3>

                  <p className="text-[12px] text-gray-500 mt-1">
                    {leader.role}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </div>
  );
}