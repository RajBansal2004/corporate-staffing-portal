// app/gallery/page.jsx

import Image from "next/image";

const galleryImages = [
  "/about-image.jpg",
  "/team.jpg",
  "/about-image.jpg",
  "/team.jpg",
  "/about-image.jpg",
  "/team.jpg",
  "/about-image.jpg",
  "/team.jpg",
  "/about-image.jpg",
];

export default function GalleryPage() {
  return (
    <div className=" min-h-screen">
         <div className=" bg-[#F5F8FC] px-6 md:px-14 pt-4 pb-4 max-w-9xl mx-auto">
            <h1
              className="
              text-[28px]
              font-semibold
              text-[#111827]
              "
            >
              Gallery
            </h1>

            <div
              className="
              mt-1
              text-[12px]
              text-[#94A3B8]
              "
            >
              Home
              <span className="mx-2">›</span>
              Gallery
            </div>

          </div>
      <div className="max-w-9xl mx-auto lg:px-6 ">

        <div className="overflow-hidden">

          {/* Header */}

         

          {/* Tabs */}

          <div className="px-6 md:px-8 mt-5">

            <div
              className="
              flex
              justify-center
              lg:gap-40 
              gap-10
              border-[#E5EAF3]
              pb-4
              "
            >

              <button
                className="
                bg-[#0D3B8E]
                text-white
                text-[13px]
                px-6
                py-2
                rounded-md
                font-medium
                "
              >
                Images
              </button>

              <button
                className="
                text-[#6B7280]
                text-[13px]
                font-medium
                "
              >
                Videos
              </button>

              <button
                className="
                text-[#6B7280]
                text-[13px]
                font-medium
                "
              >
                Events
              </button>

            </div>

          </div>

          {/* Gallery Grid */}

          <div className="p-6 md:p-8">

            <div
              className="
              grid
              grid-cols-2
              lg:grid-cols-3
              gap-4
              "
            >
              {galleryImages.map((image, index) => (
                <div
                  key={index}
                  className="
                  overflow-hidden
                  rounded-lg
                  border
                  border-[#E5EAF3]
                  bg-white
                  shadow-sm
                  hover:shadow-lg
                  transition-all
                  duration-300
                  "
                >
                  <div
                    className="
                    relative
                    h-[130px]
                    md:h-[165px]
                    overflow-hidden
                    "
                  >
                    <Image
                      src={image}
                      alt="Gallery"
                      fill
                      className="
                      object-cover
                      hover:scale-110
                      transition-transform
                      duration-500
                      "
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}

            <div className="flex justify-center mt-8">

              <button
                className="
                bg-[#0D3B8E]
                hover:bg-[#0A2F75]
                text-white
                text-[14px]
                font-medium
                px-8
                py-3
                rounded-md
                transition-all
                "
              >
                Load More
              </button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}