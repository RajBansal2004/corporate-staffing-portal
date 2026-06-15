import Image from "next/image";
import {
  Check,
  Briefcase,
  Users,
  Search,
  Rocket,
  Headphones,
  Building2,
} from "lucide-react";

interface ServiceDetailPageProps {
  title: string;
  subtitle: string;
  image: string;
  overview: string;
}

export default function ServiceDetailPage({
  title,
  subtitle,
  image,
  overview,
}: ServiceDetailPageProps) {
  const process = [
    {
      title: "Requirement Gathering",
      icon: Briefcase,
    },
    {
      title: "Candidate Sourcing",
      icon: Users,
    },
    {
      title: "Screening",
      icon: Search,
    },
    {
      title: "Deployment",
      icon: Rocket,
    },
    {
      title: "Ongoing Support",
      icon: Headphones,
    },
  ];

  const benefits = [
    "Cost Effective",
    "Skilled Workforce",
    "Quick Turnaround",
    "Reduced Administration",
    "Complete Compliance",
  ];

  const industries = [
    "Manufacturing",
    "Healthcare",
    "IT",
    "Logistics",
    "Retail",
    "Education",
    "Government",
    "Telecom",
    "Hospitality",
    "HR",
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
      {/* Hero */}
      <div className="grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold text-[#163B7A]">
            {title}
          </h1>

          <p className="mt-3 text-gray-600 text-lg">
            {subtitle}
          </p>
        </div>

        <div className="relative h-[250px] md:h-[300px] rounded-xl overflow-hidden shadow-md">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Overview */}
      <div className="mt-12">
        <h2 className="text-2xl font-semibold text-[#163B7A] mb-4">
          Overview
        </h2>

        <p className="text-gray-600 leading-8">
          {overview}
        </p>
      </div>

      {/* Process */}
      <div className="mt-14">
        <h2 className="text-2xl font-semibold text-[#163B7A] mb-8">
          Our Process
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {process.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto border rounded-lg flex items-center justify-center">
                  <Icon
                    size={28}
                    className="text-[#163B7A]"
                  />
                </div>

                <p className="mt-3 text-sm font-medium">
                  {item.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Benefits + Industries */}
      <div className="grid lg:grid-cols-2 gap-6 mt-14">
        <div className="border rounded-xl p-6">
          <h3 className="text-xl font-semibold text-[#163B7A] mb-5">
            Benefits
          </h3>

          <div className="space-y-3">
            {benefits.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3"
              >
                <Check
                  size={18}
                  className="text-green-600"
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border rounded-xl p-6">
          <h3 className="text-xl font-semibold text-[#163B7A] mb-5">
            Industries Covered
          </h3>

          <div className="grid grid-cols-2 gap-4">
            {industries.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2"
              >
                <Building2
                  size={18}
                  className="text-[#163B7A]"
                />

                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-14 bg-[#0D3B8E] rounded-xl text-white p-8 md:p-12 text-center">
        <h3 className="text-2xl md:text-3xl font-semibold">
          Looking for a customized solution?
        </h3>

        <p className="mt-3 opacity-90">
          We tailor our services to meet your
          business needs.
        </p>

        <button className="mt-6 border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-[#0D3B8E] transition">
          Request Consultation
        </button>
      </div>
    </section>
  );
}