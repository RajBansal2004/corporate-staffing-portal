
import {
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
  {
    title: "Recruitment",
    icon: UserSearch,
  },
  {
    title: "Contract Staffing",
    icon: Users,
  },
  {
    title: "Payroll Management",
    icon: Wallet,
  },
  {
    title: "Security Services",
    icon: ShieldCheck,
  },
  {
    title: "Facility Management",
    icon: Building2,
  },
  {
    title: "Housekeeping",
    icon: BrushCleaning,
  },
  {
    title: "Property Management",
    icon: Building,
  },
  {
    title: "Parking Management",
    icon: Car,
  },
  {
    title: "Front Office Management",
    icon: ConciergeBell,
  },
  {
    title: "Cafeteria Management",
    icon: UtensilsCrossed,
  },
  {
    title: "HR Consulting",
    icon: BriefcaseBusiness,
  },
  {
    title: "Training & Skill Development",
    icon: GraduationCap,
  },
];

export default function ServicesSection() {
  return (
    <section
      className="
      bg-white
      border-x
      border-[#1D4ED8]
      py-10
      "
    >
      <div className="max-w-6xl mx-auto px-4">

        <h2
          className="
          text-center
          text-[24px]
          font-semibold
          text-[#0D3B8E]
          mb-8
          "
        >
          Our Services
        </h2>

        <div
          className="
          grid
          grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          gap-4
          "
        >
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="
                border
                border-[#E5E7EB]
                rounded-lg
                p-5
                bg-white
                text-center
                hover:shadow-md
                transition-all
                duration-300
                cursor-pointer
                "
              >
                <Icon
                  size={32}
                  strokeWidth={1.5}
                  className="
                  mx-auto
                  text-[#0D3B8E]
                  "
                />

                <h3
                  className="
                  mt-3
                  text-[13px]
                  font-medium
                  text-[#1F2937]
                  leading-5
                  "
                >
                  {service.title}
                </h3>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-8">
          <button
            className="
            px-6
            py-2.5
            border
            border-[#0D3B8E]
            text-[#0D3B8E]
            rounded-md
            text-sm
            font-medium
            hover:bg-[#0D3B8E]
            hover:text-white
            transition
            "
          >
            View All Services
          </button>
        </div>

      </div>
    </section>
  );
}
