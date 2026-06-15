export default function JobsSection() {
  const jobs = [
    "Software Developer",
    "HR Executive",
    "Security Supervisor",
  ];

  return (
    <section className="py-20">

      <div className="container mx-auto px-6">

        <div className="flex justify-between items-center">

          <h2 className="text-4xl font-bold">
            Latest Job Openings
          </h2>

          <button className="bg-blue-600 text-white px-5 py-3 rounded-lg">
            View All Jobs
          </button>

        </div>

        <div className="mt-10 space-y-4">

          {jobs.map((job) => (
            <div
              key={job}
              className="border rounded-xl p-6 flex justify-between"
            >
              <h3>{job}</h3>

              <button className="text-blue-600 font-semibold">
                Apply Now
              </button>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}