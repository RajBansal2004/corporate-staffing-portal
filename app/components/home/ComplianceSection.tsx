const compliances = [
  "PF Registration",
  "ESIC Registration",
  "Labour License",
  "ISO Certification",
  "MSME",
  "GST Registration",
];

export default function ComplianceSection() {
  return (
    <section className="py-20 bg-slate-900 text-white">

      <div className="container mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Compliance & Trust
        </h2>

        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6 mt-12">

          {compliances.map((item) => (
            <div
              key={item}
              className="border border-slate-700 rounded-xl p-6 text-center"
            >
              {item}
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}