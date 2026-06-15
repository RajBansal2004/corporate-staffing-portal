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
          title="Our Services"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Services" },
          ]}
        />

        <div className="mt-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 px-5">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-md p-6 min-h-[220px] flex flex-col items-center text-center hover:shadow-md transition"
              >
                <div className="w-14 h-14 flex items-center justify-center border border-gray-200 rounded-md mb-4">
                  <Icon
                    size={28}
                    className="text-[#1E3A8A]"
                    strokeWidth={1.8}
                  />
                </div>

                <h3 className="text-[16px] font-semibold text-[#1f2937] mb-3">
                  {service.title}
                </h3>

                <p className="text-[13px] leading-6 text-gray-500 flex-grow">
                  {service.description}
                </p>

                <button className="mt-4 text-[#1E3A8A] text-sm font-medium">
                  Learn More →
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center mt-6 mb-4">
          <button className="bg-[#1E3A8A] hover:bg-[#17306f] text-white px-8 py-3 rounded-md text-sm font-medium">
            Request Consultation
          </button>
        </div>
      </div>
    </section>
  );
}