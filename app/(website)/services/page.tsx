import PageBanner from "@/app/components/PageBanner";
import {
  Briefcase,
  Users,
  FileText,
  Shield,
  Building2,
  ClipboardList,
  UserCheck,
  Home,
  Truck,
  Factory,
  Globe,
} from "lucide-react";

const services = [
  {
    title: "Recruitment Services",
    description:
      "End-to-end recruitment solutions for permanent and contractual hiring.",
    icon: Briefcase,
  },
  {
    title: "Contract Staffing",
    description:
      "Skilled workforce solutions to meet project-based staffing needs.",
    icon: Users,
  },
  {
    title: "Payroll Management",
    description:
      "Accurate payroll processing and compliance management.",
    icon: FileText,
  },
  {
    title: "Security Services",
    description:
      "Trained security personnel and surveillance solutions.",
    icon: Shield,
  },
  {
    title: "Facility Management",
    description:
      "Integrated facility management for commercial properties.",
    icon: Building2,
  },
  {
    title: "Housekeeping Services",
    description:
      "Professional housekeeping services for offices and institutions.",
    icon: ClipboardList,
  },
  {
    title: "Property Management",
    description:
      "Comprehensive property management and maintenance solutions.",
    icon: Home,
  },
  {
    title: "Parking Management",
    description:
      "Smart parking and traffic management solutions.",
    icon: Truck,
  },
  {
    title: "Front Office Management",
    description:
      "Professional front desk and customer support services.",
    icon: UserCheck,
  },
  {
    title: "Cafeteria Management",
    description:
      "Hygienic food and beverage management for workplaces.",
    icon: Factory,
  },
  {
    title: "Training & Skill Development",
    description:
      "Corporate training and workforce development programs.",
    icon: Globe,
  },
  {
    title: "Workforce Management",
    description:
      "End-to-end manpower deployment and management solutions.",
    icon: Users,
  },
];

export default function ServicesPage() {
  return (
    <section className="bg-white">
      <div className="max-w-8xl">
        <PageBanner
          title="Services"
          image="/about-image.jpg"
          description="Comprehensive manpower, staffing and facility management services tailored to your business needs."
          breadcrumbs={[
            {
              label: "Home",
              href: "/",
            },
            {
              label: "Services",
            },
          ]}
        />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 px-10">

          {services.map((service, index) => {

            const Icon = service.icon;

            return (

              <div
                key={index}
                className="
  group
  relative
  flex
  flex-col
  rounded-2xl
  border
  border-slate-400
  shadow-lg
  bg-white
  p-6
  transition-all
  duration-300
  hover:-translate-y-2
  hover:border-[#1E3A8A]
  hover:shadow-[0_18px_40px_rgba(30,58,138,.10)]
  "
              >

                {/* Top */}

                <div className="flex items-start justify-between">

                  <div
                    className="
      flex
      h-14
      w-14
      items-center
      justify-center
      rounded-xl
      bg-[#EEF4FF]
      transition-all
      duration-300
      group-hover:bg-[#1E3A8A]
      "
                  >
                    <Icon
                      size={28}
                      className="
        text-[#1E3A8A]
        transition-all
        duration-300
        group-hover:text-white
        "
                    />
                  </div>

                  <div
                    className="
      flex
      h-10
      w-10
      items-center
      justify-center
      rounded-full
      bg-[#F8FAFD]
      text-[#1E3A8A]
      transition-all
      duration-300
      group-hover:bg-[#1E3A8A]
      group-hover:text-white
      "
                  >
                    →
                  </div>

                </div>

                {/* Title */}

                <h3
                  className="
    mt-6
    text-[19px]
    font-bold
    leading-7
    text-[#1E293B]
    "
                >
                  {service.title}
                </h3>

                {/* Description */}

                <p
                  className="
    mt-3
    text-[14px]
    leading-6
    text-slate-500
    line-clamp-3
    "
                >
                  {service.description}
                </p>

                {/* Divider */}

                <div className="my-5 h-px bg-[#EEF2F7]" />

                {/* Bottom */}

                <button
                  className="
    inline-flex
    items-center
    gap-2
    text-sm
    font-semibold
    text-[#1E3A8A]
    transition-all
    duration-300
    group-hover:gap-4
    "
                >
                  Learn More

                  <span
                    className="
      transition-transform
      duration-300
      group-hover:translate-x-1
      "
                  >
                    →
                  </span>

                </button>

              </div>

            );

          })}

        </div>

        {/* CTA */}

        <div className="flex justify-center mt-8 mb-4">

          <button
            className="
    inline-flex
    items-center

    rounded-xl

    bg-[#1E3A8A]

    px-9
    py-4

    text-white
    font-semibold

    shadow-lg
    shadow-[#1E3A8A]/20

    transition-all
    duration-300

    hover:-translate-y-1
    hover:bg-[#17306F]
    hover:shadow-[0_18px_40px_rgba(30,58,138,.25)]
    "
          >
            Request Consultation
          </button>

        </div>
      </div>
    </section>
  );
}