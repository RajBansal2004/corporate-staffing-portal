"use client";

import {
  ArrowRight,
  UserSearch,
  Users,
  Wallet,
  ShieldCheck,
  Building2,
  BrushCleaning,
  Building,
  Car,
  ConciergeBell,
  UtensilsCrossed,
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";

const services = [
  { title: "Recruitment", icon: UserSearch },
  { title: "Contract Staffing", icon: Users },
  { title: "Payroll Management", icon: Wallet },
  { title: "Security Services", icon: ShieldCheck },
  { title: "Facility Management", icon: Building2 },
  { title: "Housekeeping", icon: BrushCleaning },
  { title: "Property Management", icon: Building },
  { title: "Parking Management", icon: Car },
];

export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden bg-white py-12">

      <div className="absolute inset-0" />

      <div className="absolute left-0 top-0 h-80 w-80 rounded-full" />

      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full" />

      <div className="relative max-w-7xl mx-auto px-5">

        <div className="text-center max-w-3xl mx-auto mb-12">

  <h2
    className="
    text-4xl
    md:text-5xl
    font-bold
    leading-tight
    text-[#0D3B8E]
    "
  >
    OUR SERVICES
  </h2>

  {/* Underline */}

  <div className="flex items-center justify-center mt-3">

    <span className="h-[2px] w-40 rounded-full bg-[#0D3B8E]/30" />

    <span className="mx-3 h-3 w-3 rounded-full bg-[#0D3B8E]" />

    <span className="h-[2px] w-40 rounded-full bg-[#0D3B8E]/30" />

  </div>

</div>

        {/* Services */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {services.map((service) => {

            const Icon = service.icon;

            return (

              <div
                key={service.title}
                className="
  group
  relative

  flex
  flex-col
  rounded-xl
  border
  border-slate-400
  bg-white
shadow-lg
  p-4

  transition-all
  duration-300

  hover:border-[#0D3B8E]
  hover:-translate-y-2
  hover:shadow-[0_18px_45px_rgba(13,59,142,.10)]
  "
              >

                {/* Icon */}

                <div className="flex justify-center">

                  <div
                    className="
      flex
      h-16
      w-16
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
                      size={30}
                      className="
        text-[#0D3B8E]
        transition-all
        duration-300
        group-hover:text-white
        "
                    />
                  </div>

                </div>

                {/* Title */}

                <h3
                  className="
    mt-5
    text-center

    text-[18px]
    font-bold

    text-[#1E293B]

    transition-all
    duration-300

    group-hover:text-[#0D3B8E]
    "
                >
                  {service.title}
                </h3>


                <div className="flex-1" />

                {/* Learn More */}

                <div className="flex justify-end mt-2">

                  <button
                    className="
      inline-flex
      items-center
      gap-2

      text-sm
      font-semibold

      text-[#0D3B8E]

      transition-all
      duration-300

      group-hover:gap-3
      "
                  >
                    Learn More

                    <ArrowRight
                      size={17}
                      className="
        transition-all
        duration-300
        group-hover:translate-x-1
        "
                    />

                  </button>

                </div>

              </div>

            );

          })}

        </div>

        {/* Button */}

        <div className="flex justify-center mt-12">

          <button
            className="
            inline-flex
            items-center
            gap-3

            rounded-xl

            bg-[#0D3B8E]

            px-8
            py-4

            text-white
            font-semibold

            shadow-lg
            shadow-[#0D3B8E]/20

            transition-all
            duration-300

            hover:bg-[#0A3277]
            hover:-translate-y-1
            hover:shadow-xl
            "
          >
            Explore All Services

            <ArrowRight size={20} />

          </button>

        </div>

      </div>

    </section>
  );
}