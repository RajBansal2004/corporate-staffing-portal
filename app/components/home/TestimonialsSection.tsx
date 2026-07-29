"use client";

import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useEffect, useState } from "react";

const testimonials = [
  {
    name: "Rajesh Sharma",
    company: "ABC Manufacturing Pvt. Ltd.",
    review:
      "Their manpower and payroll services have significantly improved our workforce operations. The team is professional, responsive, and highly reliable.",
  },
  {
    name: "Ankit Verma",
    company: "XYZ Logistics",
    review:
      "Excellent staffing solutions with quick deployment and complete statutory compliance. Highly recommended for businesses looking for quality manpower.",
  },
  {
    name: "Priya Mehta",
    company: "Healthcare Group",
    review:
      "Their facility management and recruitment services exceeded our expectations. Smooth onboarding process and outstanding customer support.",
  },

  // Duplicate for Infinite Loop
  {
    name: "Rajesh Sharma",
    company: "ABC Manufacturing Pvt. Ltd.",
    review:
      "Their manpower and payroll services have significantly improved our workforce operations. The team is professional, responsive, and highly reliable.",
  },
  {
    name: "Ankit Verma",
    company: "XYZ Logistics",
    review:
      "Excellent staffing solutions with quick deployment and complete statutory compliance. Highly recommended for businesses looking for quality manpower.",
  },
  {
    name: "Priya Mehta",
    company: "Healthcare Group",
    review:
      "Their facility management and recruitment services exceeded our expectations. Smooth onboarding process and outstanding customer support.",
  },
];

export default function TestimonialsSection() {
  const autoplay = Autoplay({
    delay: 3500,
    stopOnInteraction: false,
    stopOnMouseEnter: true,
  });

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      slidesToScroll: 1,
    },
    [autoplay]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", onSelect);
    onSelect();

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="bg-[#F8FAFD] py-12">
      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto mb-14">

          <span className="inline-flex items-center rounded-full border border-[#D7E6FF] bg-[#0D3B8E] px-5 py-2 text-sm font-semibold tracking-wide text-white">
            TESTIMONIALS
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-[#0D3B8E]">
            What Our Clients Say
          </h2>

          <div className="flex justify-center items-center mt-5">
            <span className="w-20 h-[2px] rounded-full bg-[#0D3B8E]/30" />
            <span className="mx-3 h-3 w-3 rounded-full bg-[#0D3B8E]" />
            <span className="w-20 h-[2px] rounded-full bg-[#0D3B8E]/30" />
          </div>

          <p className="mt-6 text-slate-500 text-lg">
            Trusted by companies across multiple industries for manpower,
            recruitment, payroll and facility management services.
          </p>

        </div>

        <div className="overflow-hidden p-4" ref={emblaRef}>
          <div className="flex">
                        {testimonials.map((item, index) => (
              <div
                key={index}
                className="
                  min-w-full
                  md:min-w-1/2
                  lg:min-w-1/3
                  px-4
                "
              >
                <div
                  className="
                    group
                    relative
                    h-full
                    rounded-3xl
                    border
                    border-[#E7EEF8]
                    bg-white
                    p-8
                    transition-all
                    duration-300
                    hover:-translate-y-2
                    hover:border-[#0D3B8E]
                    hover:shadow-[0_20px_45px_rgba(13,59,142,.08)]
                  "
                >
                  {/* Quote */}

                  <div
                    className="
                      absolute
                      right-6
                      top-6
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-xl
                      bg-[#EEF4FF]
                      text-[#0D3B8E]
                    "
                  >
                    <Quote size={22} />
                  </div>

                  {/* Rating */}

                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={18}
                        fill="#FBBF24"
                        className="text-[#FBBF24]"
                      />
                    ))}
                  </div>

                  {/* Review */}

                  <p className="mt-6 text-[15px] leading-8 text-slate-600">
                    "{item.review}"
                  </p>

                  {/* Client */}

                  <div className="mt-8 flex items-center gap-4">
                    <div
                      className="
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-full
                        bg-gradient-to-br
                        from-[#0D3B8E]
                        to-[#4E86FF]
                        text-lg
                        font-bold
                        text-white
                      "
                    >
                      {item.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .substring(0, 2)}
                    </div>

                    <div>
                      <h4 className="font-bold text-[#1E293B]">
                        {item.name}
                      </h4>

                      <p className="text-sm text-slate-500">
                        {item.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}

        <div className="mt-8 flex justify-center gap-2">
          {Array.from({
            length: Math.ceil(testimonials.length / 1),
          }).map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                selectedIndex === index
                  ? "w-8 bg-[#0D3B8E]"
                  : "w-2.5 bg-[#CBD5E1]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}