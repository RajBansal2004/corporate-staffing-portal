"use client";

import {
  Factory,
  Smartphone,
  Landmark,
  HeartPulse,
  GraduationCap,
  Building2,
  Truck,
  Warehouse,
  Shield,
  FlaskConical,
  ArrowRight,
} from "lucide-react";

const industries = [
  { title: "Manufacturing", icon: Factory },
  { title: "Telecom", icon: Smartphone },
  { title: "BFSI", icon: Landmark },
  { title: "Healthcare", icon: HeartPulse },
  { title: "Education", icon: GraduationCap },
  { title: "Government", icon: Building2 },
  { title: "Logistics", icon: Truck },
  { title: "Warehousing", icon: Warehouse },
  { title: "Defence", icon: Shield },
  { title: "R & D", icon: FlaskConical },
];

export default function IndustriesSection() {
  return (
    <section className="bg-white py-15">

      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto mb-10">

          <span
            className="
            inline-flex
            items-center
            rounded-full
            border
            border-[#D7E6FF]
            bg-[#0D3B8E]
            px-5
            py-2
            text-sm
            font-semibold
            tracking-wide
            text-white
            "
          >
            INDUSTRIES
          </span>

          <h2
            className="
            mt-6
            text-4xl
            md:text-5xl
            font-bold
            text-[#0D3B8E]
            "
          >
            Industries We Serve
          </h2>

          <div className="flex justify-center items-center mt-5">

            <span className="h-[2px] w-50 rounded-full bg-[#0D3B8E]/30" />

            <span className="mx-3 h-3 w-3 rounded-full bg-[#0D3B8E]" />

            <span className="h-[2px] w-50 rounded-full bg-[#0D3B8E]/30" />

          </div>

        </div>

        {/* Cards */}

        <div
          className="
          grid
          grid-cols-2
          md:grid-cols-3
          lg:grid-cols-5
          gap-6
          "
        >
          {industries.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="
                group
                relative
                overflow-hidden

                rounded-xl

                border
                border-slate-400
                shadow-lg
                bg-white

                p-2

                transition-all
                duration-300

                hover:-translate-y-2
                hover:border-[#0D3B8E]
                hover:shadow-[0_18px_45px_rgba(13,59,142,.10)]
                "
              >

                {/* Top Accent */}

                <span
                  className="
                  absolute
                  left-0
                  top-0
                  h-1
                  w-0
                  bg-[#0D3B8E]
                  transition-all
                  duration-300
                  group-hover:w-full
                  "
                />

                {/* Icon */}

                <div
                  className="
                  mx-auto
                  flex
                  h-10
                  w-10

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
                    size={25}
                    className="
                    text-[#0D3B8E]

                    transition-all
                    duration-300

                    group-hover:text-white
                    "
                  />
                </div>

                <h3
                  className="
                  mt-3

                  text-center

                  text-lg
                  font-semibold

                  leading-7

                  text-[#1E293B]

                  transition-all
                  duration-300

                  group-hover:text-[#0D3B8E]
                  "
                >
                  {item.title}
                </h3>
              </div>

            );

          })}
        </div>

      </div>

    </section>
  );
}