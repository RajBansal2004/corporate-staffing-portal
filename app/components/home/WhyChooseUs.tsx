import {
  Globe,
  Headphones,
  ShieldCheck,
  Users,
  Search,
  BarChart,
} from "lucide-react";

const features = [
  "PAN India Presence",
  "24x7 Support",
  "PF/ESIC Compliance",
  "Skilled Workforce",
  "Background Verification",
  "Industry Experience",
];

export default function WhyChooseUs() {
  return (
    <section
      className="
      bg-[#F8FAFC]
      border
      border-[#1D4ED8]
      rounded-b-2xl
      py-10
      "
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2
          className="
          text-center
          text-3xl
          font-bold
          text-[#0D3B8E]
          "
        >
          Why Choose Us
        </h2>

        <div
          className="
          mt-10
          grid
          md:grid-cols-3
          lg:grid-cols-6
          gap-6
          "
        >
          {features.map((item) => (
            <div
              key={item}
              className="text-center"
            >
              <ShieldCheck
                className="
                mx-auto
                text-[#0D3B8E]
                "
              />

              <p
                className="
                mt-3
                text-sm
                "
              >
                {item}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}