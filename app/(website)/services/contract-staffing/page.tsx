import {
  ClipboardList,
  Search,
  UserCheck,
  Users,
  Headphones,
  Check,
  Factory,
  HeartPulse,
  Landmark,
  ShoppingCart,
  GraduationCap,
  Building2,
  Phone,
  Hotel,
  ArrowRight,
} from "lucide-react";

export default function ContractStaffingPage() {
  const process = [
    { icon: ClipboardList, title: "Requirement\nGathering" },
    { icon: Search, title: "Candidate\nSourcing" },
    { icon: UserCheck, title: "Screening" },
    { icon: Users, title: "Deployment" },
    { icon: Headphones, title: "Ongoing\nSupport" },
  ];

  const industries = [
    { icon: Factory, name: "Manufacturing" },
    { icon: HeartPulse, name: "Healthcare" },
    { icon: Landmark, name: "BFSI" },
    { icon: ShoppingCart, name: "Logistics" },
    { icon: GraduationCap, name: "Education" },
    { icon: Building2, name: "Government" },
    { icon: Phone, name: "Telecom" },
    { icon: Hotel, name: "Hospitality" },
  ];

  return (
    <div className="min-h-screen">
      {/* TOP BANNER */}
      <section className="bg-[#EEF4FB] relative">
        <div className="max-w-7xl mx-auto px-4 md:px-6 pt-6 pb-6">
          <div className="text-[12px] text-[#94A3B8] mb-5">
            Home
            <span className="mx-2">›</span>
            Services
            <span className="mx-2">›</span>
            Contract Staffing
          </div>
          <h1 className="text-[32px] font-semibold text-[#0D3B8E]">
            Contract Staffing
          </h1>

          <p className="mt-2 text-[14px] text-[#6B7280]">
            Flexible workforce solutions for your business needs.
          </p>
        </div>
      </section>

      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 md:px-6 pt-6">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <div className="">
                <h2 className="text-3xl font-semibold text-[#111827]">
                  Overview
                </h2>

                <p className="mt-3 text-[14px] text-[#6B7280] leading-7">
                  Our contract staffing solutions help businesses
                  manage their workforce efficiently with skilled
                  and verified professionals.
                </p>

              </div>

            </div>

            {/* RIGHT IMAGE */}

            <div
              className="
  relative
  order-first
  lg:order-last
  "
            >
              <div
                className="
    lg:absolute
    lg:-top-[120px]
    lg:right-0
    lg:w-[420px]
    z-20
    "
              >
                <div className="">

                  <img
                    src="/team.jpg"
                    alt="Contract Staffing"
                    className="
              w-[420px]
              h-[250px]
              object-cover
              rounded-md
              "
                  />

                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 ">
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-[#111827] mb-10">
            Our Process
          </h2>

          <div className="flex flex-wrap justify-between gap-6">
            {process.map((item, index) => (
              <div
                key={index}
                className="flex items-center flex-1 min-w-[140px]"
              >
                <div className="text-center w-full">
                  <item.icon
                    size={42}
                    className="mx-auto text-[#123B8E] mb-4"
                  />

                  <p className="font-medium whitespace-pre-line">
                    {item.title}
                  </p>
                </div>

                {index !== process.length - 1 && (
                  <ArrowRight
                    size={26}
                    className="hidden lg:block text-[#123B8E]"
                  />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Benefits + Industries */}

        <section
          className="
  grid
  lg:grid-cols-[350px_1fr]
  gap-6
  mb-16
  "
        >

          {/* Benefits */}

          <div
            className="
    rounded-lg
    p-6
    bg-white
    "
          >
            <h3
              className="
      text-[20px]
      font-semibold
      text-[#111827]
      mb-5
      "
            >
              Benefits
            </h3>

            <div className="space-y-3">

              {[
                "Cost Effective",
                "Skilled Workforce",
                "Quick Turnaround",
                "Reduced Administration",
                "Complete Compliance",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <Check
                    size={16}
                    className="text-[#0D3B8E]"
                  />

                  <span className="text-[14px] text-[#374151]">
                    {item}
                  </span>
                </div>
              ))}

            </div>

          </div>

          {/* Industries Covered */}

          <div
            className="
    border
    border-[#E5E7EB]
    rounded-lg
    p-6
    bg-white
    shadow-md 
    "
          >
            <h3
              className="
      text-[20px]
      font-semibold
      text-[#111827]
      mb-6
      "
            >
              Industries Covered
            </h3>

            <div
              className="
      grid
      grid-cols-2
      sm:grid-cols-3
      md:grid-cols-5
      gap-6
      "
            >
              {industries.map((item, index) => (
                <div
                  key={index}
                  className="
          text-center
          flex
          flex-col
          items-center
          "
                >
                  <item.icon
                    size={28}
                    className="
            text-[#0D3B8E]
            mb-2
            "
                  />

                  <p
                    className="
            text-[13px]
            text-[#374151]
            "
                  >
                    {item.name}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </section>


      </div>
      {/* CTA */}
      <section className="bg-[#0B2A66] py-14 px-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">
          Looking for a customized solution?
        </h2>

        <p className="mb-8 text-white/80">
          We tailor our services to meet your business needs.
        </p>

        <button className="border border-white px-8 py-3 rounded-xl hover:bg-white hover:text-[#0B2A66] transition">
          Request Consultation
        </button>
      </section>
    </div>
  );
}