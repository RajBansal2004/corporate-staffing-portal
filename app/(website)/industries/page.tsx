import {
    Factory,
    Smartphone,
    Landmark,
    HeartPulse,
    GraduationCap,
    Building2,
    Truck,
    Warehouse,
    Plane,
    FlaskConical,
} from "lucide-react";
import cardImage from "../../../public/about-image.jpg";
import Image from "next/image";
import PageBanner from "@/app/components/PageBanner";
export default function IndustriesPage() {
    const industries = [
        { icon: cardImage, name: "Manufacturing" },
        { icon: cardImage, name: "Telecom" },
        { icon: cardImage, name: "BFSI" },
        { icon: cardImage, name: "Healthcare" },
        { icon: cardImage, name: "Education" },
        { icon: cardImage, name: "Government" },
        { icon: cardImage, name: "Logistics" },
        { icon: cardImage, name: "Warehousing" },
        { icon: cardImage, name: "Defence" },
        { icon: cardImage, name: "R&D" },
    ];

    return (
        <div className="bg-[#f5f8fc] min-h-screen">
            <PageBanner
                title="Industries"
                image="/about-image.jpg"
                description="Delivering specialized manpower, staffing, payroll and facility management solutions across diverse industries with a commitment to quality, compliance and operational excellence."
                breadcrumbs={[
                    {
                        label: "Home",
                        href: "/",
                    },
                    {
                        label: "Industries",
                    },
                ]}
            />
            <div className="max-w-9xl mx-auto ">
                <div className=" overflow-hidden">


                    {/* Industries Grid */}
                    {/* Industries Grid */}

                    <div className="bg-white lg:p-12 p-4">
                        <div
                            className="
    grid
    grid-cols-2
    md:grid-cols-3
    lg:grid-cols-5
    gap-5
    "
                        >
                            {industries.map((item, index) => (
                                <div
                                    key={index}
                                    className="
        border
        border-[#E2E8F0]
        rounded-md
        overflow-hidden
        bg-white
        hover:-translate-y-1
        hover:shadow-xl
        transition-all
        duration-300
        "
                                >
                                    {/* Image */}

                                    <div
                                        className="
          h-[110px]
          relative
          overflow-hidden
          "
                                    >
                                        <Image
                                            src={item.icon}
                                            alt={item.name}
                                            fill
                                            className="
            object-cover
            transition-transform
            duration-500
            hover:scale-110
            "
                                        />
                                    </div>

                                    {/* Title */}

                                    <div
                                        className="
          bg-[#F8FAFC]
          border-t
          border-[#E2E8F0]
          py-3
          text-center
          "
                                    >
                                        <p
                                            className="
            text-[12px]
            font-medium
            text-[#374151]
            "
                                        >
                                            {item.name}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Blue Stats Strip */}
                    <div
                        className="
            bg-[#0D3B8E]
            text-white
            px-6
            py-5
            "
                    >
                        <div
                            className="
              grid
              grid-cols-2
              md:grid-cols-4
              "
                        >
                            <div className="text-center border-r border-white/20">
                                <h3 className="text-[26px] font-bold">
                                    150+
                                </h3>
                                <p className="text-[12px]">
                                    Active Clients
                                </p>
                            </div>

                            <div className="text-center border-r border-white/20">
                                <h3 className="text-[26px] font-bold">
                                    20+
                                </h3>
                                <p className="text-[12px]">
                                    Industries
                                </p>
                            </div>

                            <div className="text-center border-r border-white/20">
                                <h3 className="text-[26px] font-bold">
                                    5000+
                                </h3>
                                <p className="text-[12px]">
                                    Employees Deployed
                                </p>
                            </div>

                            <div className="text-center">
                                <h3 className="text-[26px] font-bold">
                                    50+
                                </h3>
                                <p className="text-[12px]">
                                    Locations
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Content */}
                    <div className="px-12 py-6">

                        <h2
                            className="
              text-[20px]
              font-semibold
              text-[#111827]
              "
                        >
                            Our Industry Expertise
                        </h2>

                        <p
                            className="
              mt-3
              text-[14px]
              text-[#6B7280]
              leading-7
              max-w-[700px]
              "
                        >
                            We understand the unique challenges of each industry
                            and deliver customized workforce solutions that
                            improve efficiency and growth.
                        </p>

                        <button
                            className="
              mt-6
              bg-[#0D3B8E]
              hover:bg-[#0A2F75]
              text-white
              px-5
              py-2.5
              rounded-md
              text-[14px]
              font-medium
              transition-all
              "
                        >
                            Get In Touch
                        </button>

                    </div>

                </div>
            </div>
        </div>
    );
}