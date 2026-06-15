export default function StatsSection() {
  const stats = [
    {
      value: "5000+",
      label: "Employees Deployed",
    },
    {
      value: "150+",
      label: "Active Clients",
    },
    {
      value: "50+",
      label: "Locations Served",
    },
    {
      value: "12000+",
      label: "Job Placements",
    },
  ];

  return (
    <section className="py-20 bg-blue-600 text-white">

      <div className="container mx-auto px-6">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item) => (
            <div
              key={item.label}
              className="text-center"
            >
              <h3 className="text-5xl font-bold">
                {item.value}
              </h3>

              <p className="mt-3">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}