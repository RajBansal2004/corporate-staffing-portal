export default function ClientSection() {
  return (
    <section className="py-20">

      <div className="container mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Trusted By Leading Companies
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 mt-12">

          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="h-24 rounded-xl bg-slate-100 flex items-center justify-center"
            >
              Logo
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}