"use client";

const clients = [
  "TATA",
  "Infosys",
  "HCL",
  "Wipro",
  "Airtel",
  "L&T",
  "Reliance",
  "ICICI",
  "SBI",
  "Tech Mahindra",
  "Accenture",
  "Capgemini",
];

const logos = [...clients, ...clients];

export default function ClientSection() {
  return (
    <section className=" bg-[#F8FAFC]
      border
      border-[#1D4ED8]
      rounded-b-2xl
      py-10
       overflow-hidden">

      <div className="max-w-7xl mx-auto px-5">

        <div className="text-center max-w-3xl mx-auto mb-10">

          <span
            className="
            inline-flex
            items-center
            rounded-full
            border
            border-[#D7E6FF]
            bg-[#0D3B8E]
            px-5
            py-2
            text-sm
            font-semibold
            tracking-wide
            text-white
            "
          >
            OUR CLIENTS
          </span>

          <h2
            className="
            mt-6
            text-4xl
            md:text-5xl
            font-bold
            text-[#0D3B8E]
            "
          >
            Trusted By Leading Companies
          </h2>

          <div className="flex justify-center items-center mt-5">
            <span className="w-20 h-[2px] rounded-full bg-[#0D3B8E]/30" />
            <span className="mx-3 h-3 w-3 rounded-full bg-[#0D3B8E]" />
            <span className="w-20 h-[2px] rounded-full bg-[#0D3B8E]/30" />
          </div>

        </div>

      </div>

      {/* Slider */}

      <div className="relative overflow-hidden p-4">

        {/* Left Fade */}

        <div className="absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-[#F8FAFD] to-transparent" />

        {/* Right Fade */}

        <div className="absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-[#F8FAFD] to-transparent" />

        <div className="flex min-w-max animate-marquee">

          {logos.map((item, index) => (

            <div
              key={index}
              className="
              mx-4

              flex
              h-32
              w-64
              shrink-0

              items-center
              gap-5

              rounded-2xl

              border
              border-[#E5ECF7]

              bg-white

              px-6

              shadow-sm

              transition-all
              duration-300

              hover:-translate-y-2
              hover:border-[#0D3B8E]
              hover:shadow-xl
              "
            >

              {/* Dummy Avatar */}

              <div
                className="
                flex
                h-16
                w-16
                shrink-0
                items-center
                justify-center

                rounded-full

                bg-gradient-to-br
                from-[#0D3B8E]
                to-[#4E86FF]

                text-xl
                font-bold
                text-white
                "
              >
                {item.substring(0, 2).toUpperCase()}
              </div>

              <div>

                <h3 className="font-bold text-[#1E293B]">
                  {item}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Trusted Client
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}