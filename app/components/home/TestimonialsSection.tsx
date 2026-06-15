export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-slate-50">

      <div className="container mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          What Clients Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mt-12">

          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-white p-8 rounded-xl shadow"
            >
              <p>
                Workforce360 has helped us
                streamline recruitment and
                workforce management across
                multiple locations.
              </p>

              <h4 className="mt-6 font-semibold">
                Corporate Client
              </h4>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}