"use client";

import Image from "next/image";
import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowLeft, ArrowRight } from "lucide-react";

const gallery = [
  "/about-image.jpg",
  "/team.jpg",
  "/about-image.jpg",
  "/team.jpg",
  "/about-image.jpg",
  "/team.jpg",
  "/about-image.jpg",
  "/team.jpg",
];

export default function GallerySection() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      slidesToScroll: 1,
    },
    [
      Autoplay({
        delay: 3500,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <section className="bg-[#F8FAFD] py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5">
        {/* Heading */}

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
            text-white
            "
          >
            GALLERY
          </span>

          <h2
            className="
            mt-5
            text-4xl
            md:text-5xl
            font-bold
            text-[#0D3B8E]
            "
          >
            Moments That Define Us
          </h2>

          <div className="flex justify-center items-center mt-5">
            <span className="w-10 h-[2px] bg-[#0D3B8E]/30 rounded-full" />
            <span className="mx-3 w-3 h-3 rounded-full bg-[#0D3B8E]" />
            <span className="w-10 h-[2px] bg-[#0D3B8E]/30 rounded-full" />
          </div>
        </div>

        {/* Slider */}

        <div className="relative">
          {/* Left Button */}

          <button
            onClick={scrollPrev}
            className="
            absolute
            left-2
            md:left-4
            top-1/2
            -translate-y-1/2
            z-30

            h-12
            w-12
            md:h-14
            md:w-14

            rounded-full

            bg-white/95
            backdrop-blur-xl

            border
            border-[#DCE8FF]

            shadow-xl

            flex
            items-center
            justify-center

            transition-all
            duration-300

            hover:bg-[#0D3B8E]
            hover:text-white
            hover:scale-110
            "
          >
            <ArrowLeft size={22} />
          </button>

          {/* Right Button */}

          <button
            onClick={scrollNext}
            className="
            absolute
            right-2
            md:right-4
            top-1/2
            -translate-y-1/2
            z-30

            h-12
            w-12
            md:h-14
            md:w-14

            rounded-full

            bg-white/95
            backdrop-blur-xl

            border
            border-[#DCE8FF]

            shadow-xl

            flex
            items-center
            justify-center

            transition-all
            duration-300

            hover:bg-[#0D3B8E]
            hover:text-white
            hover:scale-110
            "
          >
            <ArrowRight size={22} />
          </button>

          {/* Embla */}

          <div
            className="overflow-hidden"
            ref={emblaRef}
          >
            <div className="flex">
              {gallery.map((image, index) => (
                <div
                  key={index}
                  className="
                  min-w-full
                  sm:min-w-1/2
                  lg:min-w-1/3
                  xl:min-w-1/4

                  px-3
                  "
                >
                  <div
                    className="
                    group
                    relative

                    h-[260px]
                    md:h-[300px]

                    overflow-hidden

                    rounded-3xl

                    border
                    border-[#E6EDF7]

                    bg-white

                    transition-all
                    duration-500

                    hover:-translate-y-2
                    hover:border-[#0D3B8E]
                    hover:shadow-[0_20px_50px_rgba(13,59,142,.12)]
                    "
                  >
                    <Image
                      src={image}
                      alt={`Gallery ${index + 1}`}
                      fill
                      className="
                      object-cover
                      transition-transform
                      duration-700
                      group-hover:scale-110
                      "
                    />

                    <div
                      className="
                      absolute
                      inset-0

                      bg-gradient-to-t
                      from-black/40
                      via-transparent
                      to-transparent

                      opacity-0
                      group-hover:opacity-100

                      transition
                      duration-500
                      "
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}