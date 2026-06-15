const industries = [
  "Manufacturing",
  "Telecom",
  "BFSI",
  "Healthcare",
  "Education",
  "Government",
  "Logistics",
  "Warehousing",
  "Defence",
  "R&D",
];

export default function IndustriesSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Industries We Serve
        </h2>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mt-12">

          {industries.map((item) => (
            <div
              key={item}
              className="bg-white border rounded-xl p-8 text-center hover:bg-blue-600 hover:text-white transition"
            >
              {item}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}