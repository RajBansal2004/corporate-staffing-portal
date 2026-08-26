"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import {
  ArrowLeft,
  ArrowRight,
  Loader2,
  Play,
} from "lucide-react";

import { getGallery } from "@/app/services/gallery.service";

export default function GallerySection() {

  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);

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

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      slidesToScroll: 1,
    },
    [autoplay]
  );

  // =====================================================
  // PREVIOUS
  // =====================================================

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  // =====================================================
  // NEXT
  // =====================================================

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  // =====================================================
  // FETCH GALLERY
  // =====================================================

  useEffect(() => {

    let mounted = true;

    async function fetchGallery() {

      try {

        setLoading(true);

        const response = await getGallery();

        console.log(
          "Gallery API:",
          response
        );

        if (!mounted) {
          return;
        }

        /*
         * API:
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

        /*
         * Only Active gallery items.
         */

        const activeGallery = data.filter(
          (item) =>
            !item.status ||
            item.status === "Active"
        );

        setGallery(activeGallery);

      } catch (error) {

        console.error(
          "Gallery fetch error:",
          error
        );

        if (mounted) {
          setGallery([]);
        }

      } finally {

        if (mounted) {
          setLoading(false);
        }

      }

    }

    fetchGallery();

    return () => {
      mounted = false;
    };

  }, []);

  // =====================================================
  // EMPTY STATE
  // =====================================================

  if (
    !loading &&
    gallery.length === 0
  ) {
    return null;
  }

  return (

    <section
      className="
        overflow-hidden
        bg-[#F8FAFD]
        py-10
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
            mb-10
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
              text-white
            "
          >
            GALLERY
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
            Moments That Define Us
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
                w-10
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
                w-10
                rounded-full
                bg-[#0D3B8E]/30
              "
            />

          </div>

        </div>


        {/* =================================================
            LOADING
        ================================================= */}

        {loading ? (

          <div
            className="
              flex
              h-[300px]
              items-center
              justify-center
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

          /* =================================================
              SLIDER
          ================================================= */

          <div className="relative">


            {/* =================================================
                LEFT BUTTON
            ================================================= */}

            {gallery.length > 1 && (

              <button
                type="button"
                onClick={scrollPrev}
                aria-label="Previous gallery"
                className="
                  absolute
                  left-2
                  top-1/2
                  z-30
                  flex
                  h-12
                  w-12
                  -translate-y-1/2
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#DCE8FF]
                  bg-white/95
                  text-[#0D3B8E]
                  shadow-xl
                  backdrop-blur-xl
                  transition-all
                  duration-300

                  hover:scale-110
                  hover:bg-[#0D3B8E]
                  hover:text-white

                  md:left-4
                  md:h-14
                  md:w-14
                "
              >

                <ArrowLeft
                  size={22}
                />

              </button>

            )}


            {/* =================================================
                EMBLA
            ================================================= */}

            <div
              ref={emblaRef}
              className="overflow-hidden"
            >

              <div className="flex">

                {gallery.map(
                  (item, index) => {

                    /*
                     * Image:
                     * mediaUrl
                     *
                     * Video:
                     * thumbnail first
                     * mediaUrl as fallback
                     */

                    const imageUrl =
                      item.mediaType === "Video"
                        ? (
                            item.thumbnail ||
                            item.mediaUrl
                          )
                        : item.mediaUrl;


                    return (

                      <div
                        key={
                          item._id ||
                          index
                        }
                        className="
                          min-w-full
                          px-3

                          sm:min-w-1/2

                          lg:min-w-1/3

                          xl:min-w-1/4
                        "
                      >

                        <div
                          className="
                            group
                            relative
                            h-[260px]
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

                            md:h-[300px]
                          "
                        >

                          {/* =================================================
                              IMAGE
                          ================================================= */}

                          {imageUrl ? (

                            <Image
                              src={imageUrl}
                              alt={
                                item.title ||
                                `Gallery ${index + 1}`
                              }
                              fill
                              sizes="
                                (max-width: 640px) 100vw,
                                (max-width: 1024px) 50vw,
                                (max-width: 1280px) 33vw,
                                25vw
                              "
                              className="
                                object-cover
                                transition-transform
                                duration-700
                                group-hover:scale-110
                              "
                            />

                          ) : (

                            <div
                              className="
                                flex
                                h-full
                                w-full
                                items-center
                                justify-center
                                bg-[#EEF4FF]
                                text-sm
                                font-medium
                                text-[#0D3B8E]
                              "
                            >
                              No Media
                            </div>

                          )}


                          {/* =================================================
                              VIDEO INDICATOR
                          ================================================= */}

                          {item.mediaType === "Video" && (

                            <div
                              className="
                                absolute
                                left-4
                                top-4
                                z-10
                                flex
                                h-10
                                w-10
                                items-center
                                justify-center
                                rounded-full
                                bg-white/95
                                text-[#0D3B8E]
                                shadow-lg
                                backdrop-blur
                              "
                            >

                              <Play
                                size={17}
                                fill="currentColor"
                              />

                            </div>

                          )}


                          {/* =================================================
                              OVERLAY
                          ================================================= */}

                          <div
                            className="
                              absolute
                              inset-0
                              bg-gradient-to-t
                              from-black/55
                              via-transparent
                              to-transparent
                              opacity-0
                              transition
                              duration-500
                              group-hover:opacity-100
                            "
                          />


                          {/* =================================================
                              TITLE
                          ================================================= */}

                          {item.title && (

                            <div
                              className="
                                absolute
                                bottom-0
                                left-0
                                right-0
                                z-10
                                translate-y-3
                                p-5
                                opacity-0
                                transition-all
                                duration-500
                                group-hover:translate-y-0
                                group-hover:opacity-100
                              "
                            >

                              <h3
                                className="
                                  truncate
                                  text-base
                                  font-bold
                                  text-white
                                "
                              >
                                {item.title}
                              </h3>


                              {item.category && (

                                <p
                                  className="
                                    mt-1
                                    text-xs
                                    text-white/80
                                  "
                                >
                                  {item.category}
                                </p>

                              )}

                            </div>

                          )}

                        </div>

                      </div>

                    );

                  }
                )}

              </div>

            </div>


            {/* =================================================
                RIGHT BUTTON
            ================================================= */}

            {gallery.length > 1 && (

              <button
                type="button"
                onClick={scrollNext}
                aria-label="Next gallery"
                className="
                  absolute
                  right-2
                  top-1/2
                  z-30
                  flex
                  h-12
                  w-12
                  -translate-y-1/2
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#DCE8FF]
                  bg-white/95
                  text-[#0D3B8E]
                  shadow-xl
                  backdrop-blur-xl
                  transition-all
                  duration-300

                  hover:scale-110
                  hover:bg-[#0D3B8E]
                  hover:text-white

                  md:right-4
                  md:h-14
                  md:w-14
                "
              >

                <ArrowRight
                  size={22}
                />

              </button>

            )}

          </div>

        )}

      </div>

    </section>

  );

}