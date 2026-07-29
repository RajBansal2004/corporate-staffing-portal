"use client";

import {
  Users,
  Building2,
  MapPinned,
  BriefcaseBusiness,
} from "lucide-react";

const stats = [
  {
    value: "5000+",
    label: "Employees Deployed",
    icon: Users,
  },
  {
    value: "150+",
    label: "Active Clients",
    icon: Building2,
  },
  {
    value: "50+",
    label: "Locations Served",
    icon: MapPinned,
  },
  {
    value: "12000+",
    label: "Job Placements",
    icon: BriefcaseBusiness,
  },
];

export default function StatsSection() {
  return (
    <section className="relative overflow-hidden py-15 bg-[#0D3B8E]">

      {/* Background Decoration */}

      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

      <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#4F83F7]/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="text-center mb-10">

          <span
            className="
            inline-flex
            rounded-full
            border
            border-white/20
            bg-white/10
            px-5
            py-2
            text-sm
            font-semibold
            text-white
            backdrop-blur-md
            "
          >
            OUR ACHIEVEMENTS
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-white">
            Numbers That Speak
          </h2>

          <div className="flex justify-center mt-5">

            <span className="w-50 h-[2px] bg-white/40 rounded-full" />

            <span className="mx-3 w-3 h-3 rounded-full bg-white" />

            <span className="w-50 h-[2px] bg-white/40 rounded-full" />

          </div>

        </div>

        {/* Stats */}

        <div
          className="
          grid
          grid-cols-2
          lg:grid-cols-4
          gap-6
          "
        >
          {stats.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.label}
                className="
                group

                rounded-3xl

                border
                border-white/15
                bg-white/10
                backdrop-blur-xl
                p-2
                text-center
                transition-all
                duration-300

                hover:-translate-y-2
                hover:bg-white/15
                hover:border-white/30
                "
              >

                {/* Icon */}

                <div
                  className="
                  mx-auto

                  flex
                  h-12
                  w-12

                  items-center
                  justify-center

                  rounded-2xl

                  bg-white/10

                  transition-all
                  duration-300

                  group-hover:bg-white
                  "
                >

                  <Icon
                    size={30}
                    className="
                    text-white
                    transition-all
                    duration-300
                    group-hover:text-[#0D3B8E]
                    "
                  />

                </div>

                {/* Number */}

                <h3
                  className="
                  mt-6

                  text-3xl
                  font-extrabold

                  tracking-tight

                  text-white
                  "
                >
                  {item.value}
                </h3>

                {/* Label */}

                <p
                  className="
                  mt-3

                  text-white/80

                  text-base

                  leading-7
                  "
                >
                  {item.label}
                </p>

              </div>

            );

          })}
        </div>

      </div>

    </section>
  );
}