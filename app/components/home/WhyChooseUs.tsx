"use client";

import {
  Globe,
  Headphones,
  ShieldCheck,
  Users,
  Search,
  BarChart,
} from "lucide-react";

const features = [
  {
    title: "PAN India Presence",
    icon: Globe,
  },
  {
    title: "24x7 Support",
    icon: Headphones,
  },
  {
    title: "PF/ESIC Compliance",
    icon: ShieldCheck,
  },
  {
    title: "Skilled Workforce",
    icon: Users,
  },
  {
    title: "Background Verification",
    icon: Search,
  },
  {
    title: "Industry Experience",
    icon: BarChart,
  },
];

export default function WhyChooseUs() {
  return (
    <section className=" bg-[#F8FAFC]
      border
      border-[#1D4ED8]
      rounded-b-2xl
      py-10">

      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="text-center mb-14">

          <h2 className="text-4xl md:text-5xl font-bold text-[#0D3B8E]">
            WHY CHOOSE US
          </h2>

          <div className="flex justify-center items-center mt-5">

            <span className="w-40 h-[2px] bg-[#0D3B8E]/30 rounded-full" />

            <span className="mx-3 w-3 h-3 rounded-full bg-[#0D3B8E]" />

            <span className="w-40 h-[2px] bg-[#0D3B8E]/30 rounded-full" />

          </div>

        </div>

        {/* Features */}

        <div
          className="
          grid
          grid-cols-2
          md:grid-cols-3
          lg:grid-cols-6
          gap-5
          "
        >
          {features.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="
                group
                shadow-lg
                rounded-lg

                border
                border-slate-400

                bg-white

                p-2

                text-center

                transition-all
                duration-300

                hover:-translate-y-2
                hover:border-[#0D3B8E]
                hover:shadow-[0_18px_40px_rgba(13,59,142,.08)]
                "
              >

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
                    size={30}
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
                  mt-2
                  text-[15px]
                  font-semibold

                  leading-6

                  text-[#1E293B]

                  transition-colors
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