"use client";

import {
  Quote,
  Star,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";

import Image from "next/image";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  getTestimonials,
} from "@/app/services/testimonial.service";


export default function TestimonialsSection() {

  const [testimonials, setTestimonials] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");


  // =====================================================
  // AUTOPLAY
  // =====================================================

  const autoplay = useMemo(
    () =>
      Autoplay({
        delay: 3500,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    []
  );


  // =====================================================
  // EMBLA
  // =====================================================

  const [
    emblaRef,
    emblaApi,
  ] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      slidesToScroll: 1,
    },
    [autoplay]
  );


  const [
    selectedIndex,
    setSelectedIndex,
  ] = useState(0);


  // =====================================================
  // FETCH TESTIMONIALS
  // =====================================================

  useEffect(() => {

    let mounted = true;


    async function fetchTestimonials() {

      try {

        setLoading(true);

        setError("");


        const response =
          await getTestimonials({
            status: "Active",
          });


        console.log(
          "Testimonials API:",
          response
        );


        if (!mounted) {
          return;
        }


        /*
         * API response:
         *
         * {
         *   success: true,
         *   data: [...]
         * }
         */

        const data =
          Array.isArray(response)
            ? response
            : Array.isArray(response?.data)
              ? response.data
              : Array.isArray(response?.data?.data)
                ? response.data.data
                : [];


        setTestimonials(data);


      } catch (err) {

        console.error(
          "Testimonials fetch error:",
          err
        );


        if (mounted) {

          setTestimonials([]);

          setError(
            err?.response?.data?.message ||
            "Unable to load testimonials."
          );

        }

      } finally {

        if (mounted) {

          setLoading(false);

        }

      }

    }


    fetchTestimonials();


    return () => {

      mounted = false;

    };

  }, []);


  // =====================================================
  // EMBLA SELECT
  // =====================================================

  useEffect(() => {

    if (!emblaApi) {
      return;
    }


    const onSelect = () => {

      setSelectedIndex(
        emblaApi.selectedScrollSnap()
      );

    };


    emblaApi.on(
      "select",
      onSelect
    );


    onSelect();


    return () => {

      emblaApi.off(
        "select",
        onSelect
      );

    };

  }, [emblaApi]);


  // =====================================================
  // PREVIOUS
  // =====================================================

  const scrollPrev =
    useCallback(() => {

      if (emblaApi) {

        emblaApi.scrollPrev();

      }

    }, [emblaApi]);


  // =====================================================
  // NEXT
  // =====================================================

  const scrollNext =
    useCallback(() => {

      if (emblaApi) {

        emblaApi.scrollNext();

      }

    }, [emblaApi]);


  // =====================================================
  // EMPTY
  // =====================================================

  if (
    !loading &&
    testimonials.length === 0
  ) {

    return null;

  }


  return (

    <section
      className="
        bg-[#F8FAFD]
        py-12
      "
    >

      <div
        className="
          mx-auto
          max-w-7xl
          px-5
        "
      >


        {/* =================================================
            HEADING
        ================================================= */}

        <div
          className="
            mx-auto
            mb-14
            max-w-3xl
            text-center
          "
        >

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
            TESTIMONIALS
          </span>


          <h2
            className="
              mt-5
              text-4xl
              font-bold
              text-[#0D3B8E]
              md:text-5xl
            "
          >
            What Our Clients Say
          </h2>


          {/* Underline */}

          <div
            className="
              mt-5
              flex
              items-center
              justify-center
            "
          >

            <span
              className="
                h-[2px]
                w-20
                rounded-full
                bg-[#0D3B8E]/30
              "
            />

            <span
              className="
                mx-3
                h-3
                w-3
                rounded-full
                bg-[#0D3B8E]
              "
            />

            <span
              className="
                h-[2px]
                w-20
                rounded-full
                bg-[#0D3B8E]/30
              "
            />

          </div>


          <p
            className="
              mt-6
              text-lg
              text-slate-500
            "
          >
            Trusted by companies across multiple industries
            for manpower, recruitment, payroll and facility
            management services.
          </p>

        </div>


        {/* =================================================
            LOADING
        ================================================= */}

        {loading ? (

          <div
            className="
              flex
              items-center
              justify-center
              py-16
            "
          >

            <Loader2
              size={32}
              className="
                animate-spin
                text-[#0D3B8E]
              "
            />

          </div>

        ) : (

          <>


            {/* =================================================
                CAROUSEL WRAPPER
            ================================================= */}

            <div
              className="
                relative
              "
            >


              {/* =================================================
                  PREVIOUS BUTTON
              ================================================= */}

              {testimonials.length > 1 && (

                <button
                  type="button"
                  onClick={scrollPrev}
                  aria-label="Previous testimonial"
                  className="
                    absolute
                    left-0
                    top-1/2
                    z-20

                    flex
                    h-11
                    w-11
                    -translate-y-1/2
                    items-center
                    justify-center

                    rounded-full

                    border
                    border-[#D7E6FF]

                    bg-white

                    text-[#0D3B8E]

                    shadow-md

                    transition-all
                    duration-300

                    hover:bg-[#0D3B8E]
                    hover:text-white
                    hover:shadow-lg

                    sm:-left-1
                    lg:-left-3
                  "
                >

                  <ChevronLeft
                    size={20}
                  />

                </button>

              )}


              {/* =================================================
                  EMBLA
              ================================================= */}

              <div
                ref={emblaRef}
                className="
                  overflow-hidden
                  px-5
                  py-4
                  sm:px-8
                "
              >

                <div
                  className="
                    flex
                  "
                >

                  {testimonials.map(
                    (item, index) => {


                      // =================================================
                      // REAL API FIELDS
                      // =================================================

                      const name =
                        item.clientName ||
                        "Client";


                      const company =
                        item.company ||
                        "";


                      const designation =
                        item.designation ||
                        "";


                      const review =
                        item.testimonial ||
                        "";


                      const image =
                        item.image ||
                        "";


                      const rating =
                        Math.min(
                          5,
                          Math.max(
                            0,
                            Number(
                              item.rating ?? 5
                            )
                          )
                        );


                      // =================================================
                      // INITIALS FALLBACK
                      // =================================================

                      const initials =
                        name
                          .trim()
                          .split(/\s+/)
                          .map(
                            (part) =>
                              part[0]
                          )
                          .join("")
                          .substring(
                            0,
                            2
                          )
                          .toUpperCase();


                      return (

                        <div
                          key={
                            item._id ||
                            index
                          }
                          className="
                            min-w-full
                            px-3

                            md:min-w-1/2
                            md:px-4

                            lg:min-w-1/3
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


                            {/* =================================================
                                QUOTE
                            ================================================= */}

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

                              <Quote
                                size={22}
                              />

                            </div>


                            {/* =================================================
                                RATING
                            ================================================= */}

                            <div
                              className="
                                flex
                                gap-1
                              "
                            >

                              {[
                                1,
                                2,
                                3,
                                4,
                                5,
                              ].map(
                                (star) => (

                                  <Star
                                    key={
                                      star
                                    }
                                    size={18}
                                    fill={
                                      star <=
                                      rating
                                        ? "#FBBF24"
                                        : "transparent"
                                    }
                                    className={
                                      star <=
                                      rating
                                        ? "text-[#FBBF24]"
                                        : "text-slate-300"
                                    }
                                  />

                                )
                              )}

                            </div>


                            {/* =================================================
                                REVIEW
                            ================================================= */}

                            <p
                              className="
                                mt-6
                                text-[15px]
                                leading-8
                                text-slate-600
                              "
                            >
                              "{review}"
                            </p>


                            {/* =================================================
                                CLIENT
                            ================================================= */}

                            <div
                              className="
                                mt-8
                                flex
                                items-center
                                gap-4
                              "
                            >


                              {/* IMAGE / FALLBACK */}

                              {image ? (

                                <div
                                  className="
                                    relative
                                    h-14
                                    w-14
                                    shrink-0
                                    overflow-hidden
                                    rounded-full
                                    border
                                    border-[#D7E6FF]
                                    bg-[#EEF4FF]
                                  "
                                >

                                  <Image
                                    src={image}
                                    alt={name}
                                    fill
                                    sizes="56px"
                                    className="
                                      object-cover
                                    "
                                  />

                                </div>

                              ) : (

                                <div
                                  className="
                                    flex
                                    h-14
                                    w-14
                                    shrink-0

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

                                  {initials}

                                </div>

                              )}


                              {/* CLIENT INFO */}

                              <div
                                className="
                                  min-w-0
                                "
                              >

                                <h4
                                  className="
                                    truncate
                                    font-bold
                                    text-[#1E293B]
                                  "
                                >
                                  {name}
                                </h4>


                                {company && (

                                  <p
                                    className="
                                      truncate
                                      text-sm
                                      text-slate-500
                                    "
                                  >
                                    {company}
                                  </p>

                                )}


                                {designation && (

                                  <p
                                    className="
                                      truncate
                                      text-xs
                                      text-slate-400
                                    "
                                  >
                                    {designation}
                                  </p>

                                )}

                              </div>

                            </div>

                          </div>

                        </div>

                      );

                    }
                  )}

                </div>

              </div>


              {/* =================================================
                  NEXT BUTTON
              ================================================= */}

              {testimonials.length > 1 && (

                <button
                  type="button"
                  onClick={scrollNext}
                  aria-label="Next testimonial"
                  className="
                    absolute
                    right-0
                    top-1/2
                    z-20

                    flex
                    h-11
                    w-11
                    -translate-y-1/2
                    items-center
                    justify-center

                    rounded-full

                    border
                    border-[#D7E6FF]

                    bg-white

                    text-[#0D3B8E]

                    shadow-md

                    transition-all
                    duration-300

                    hover:bg-[#0D3B8E]
                    hover:text-white
                    hover:shadow-lg

                    sm:-right-1
                    lg:-right-3
                  "
                >

                  <ChevronRight
                    size={20}
                  />

                </button>

              )}

            </div>


            {/* =================================================
                DOTS
            ================================================= */}

            {testimonials.length > 1 && (

              <div
                className="
                  mt-8
                  flex
                  items-center
                  justify-center
                  gap-2
                "
              >

                {testimonials.map(
                  (_, index) => (

                    <button
                      key={index}
                      type="button"
                      onClick={() =>
                        emblaApi?.scrollTo(
                          index
                        )
                      }
                      aria-label={
                        `Go to testimonial ${index + 1}`
                      }
                      className={`
                        h-2.5
                        rounded-full
                        transition-all
                        duration-300

                        ${
                          selectedIndex ===
                          index
                            ? "w-8 bg-[#0D3B8E]"
                            : "w-2.5 bg-[#CBD5E1]"
                        }
                      `}
                    />

                  )
                )}

              </div>

            )}

          </>

        )}

      </div>

    </section>

  );

}