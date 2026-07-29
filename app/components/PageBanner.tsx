"use client";

import Image from "next/image";
import Link from "next/link";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  description?: string;
  image?: string;
  breadcrumbs?: Breadcrumb[];
}

export default function PageBanner({
  title,
  description,
  image = "/about-image.jpg",
  breadcrumbs = [],
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden">

      {/* Background */}

      <div className="absolute inset-0">

        <Image
          src={image}
          alt={title}
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#071B45]/75" />

        <div className="absolute inset-0 bg-gradient-to-r from-[#081F49]/90 via-[#081F49]/75 to-transparent" />

      </div>

      {/* Content */}

      <div className="relative max-w-7xl mx-auto">

        <div className="min-h-[120px] flex p-6">

          <div className="max-w-3xl">

            {/* Title */}

            <h1
              className="
              text-2xl
              md:text-3xl
              font-bold
              text-white
              "
            >
              {title}
            </h1>

            {/* Breadcrumb */}

            {breadcrumbs.length > 0 && (

              <div
                className="
                mt-5

                inline-flex
                flex-wrap
                items-center
                gap-2

                rounded-xl

                bg-white/10

                backdrop-blur-md

                px-5
                py-3

                text-sm

                text-blue-100
                "
              >

                {breadcrumbs.map((item, index) => (

                  <div
                    key={index}
                    className="flex items-center gap-2"
                  >

                    {item.href ? (

                      <Link
                        href={item.href}
                        className="
                        transition
                        hover:text-white
                        "
                      >
                        {item.label}
                      </Link>

                    ) : (

                      <span className="font-semibold text-white">
                        {item.label}
                      </span>

                    )}

                    {index !== breadcrumbs.length - 1 && (
                      <span className="text-white">›</span>
                    )}

                  </div>

                ))}

              </div>

            )}

            {/* Description */}

            {description && (

              <p
                className="
                mt-6
          max-w-2xl
          text-sm
          leading-6
          text-blue-100
                "
              >
                {description}
              </p>

            )}

          </div>

        </div>

      </div>

    </section>
  );
}