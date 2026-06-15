export default function GallerySection() {
  return (
    <section className="py-20 bg-slate-50">

      <div className="container mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          Gallery
        </h2>

        <div className="grid md:grid-cols-4 gap-6 mt-12">

          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-64 rounded-xl bg-slate-300"
            />
          ))}

        </div>

      </div>

    </section>
  );
}