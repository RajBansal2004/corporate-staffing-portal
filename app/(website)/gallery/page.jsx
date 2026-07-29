"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import PageBanner from "@/app/components/PageBanner";

const galleryData = {
  images: [
    { id: 1, image: "/about-image.jpg", title: "Office Workspace" },
    { id: 2, image: "/team.jpg", title: "Team Meeting" },
    { id: 3, image: "/about-image.jpg", title: "Corporate Event" },
    { id: 4, image: "/team.jpg", title: "Office Interior" },
    { id: 5, image: "/about-image.jpg", title: "Conference Hall" },
    { id: 6, image: "/team.jpg", title: "Business Meeting" },
    { id: 7, image: "/about-image.jpg", title: "Staff Activity" },
    { id: 8, image: "/team.jpg", title: "Training Session" },
    { id: 9, image: "/about-image.jpg", title: "Reception Area" },
    { id: 10, image: "/team.jpg", title: "Employee Discussion" },
    { id: 11, image: "/about-image.jpg", title: "Client Visit" },
    { id: 12, image: "/team.jpg", title: "Annual Function" },
  ],

  videos: [
    {
      id: 1,
      thumbnail: "/about-image.jpg",
      title: "Corporate Office Tour",
      url: "https://www.youtube.com/watch?v=VIDEO_ID_1",
    },
    {
      id: 2,
      thumbnail: "/team.jpg",
      title: "Recruitment Drive",
      url: "https://www.youtube.com/watch?v=VIDEO_ID_2",
    },
    {
      id: 3,
      thumbnail: "/about-image.jpg",
      title: "Training Program",
      url: "https://www.youtube.com/watch?v=VIDEO_ID_3",
    },
    {
      id: 4,
      thumbnail: "/team.jpg",
      title: "Client Meeting",
      url: "https://www.youtube.com/watch?v=VIDEO_ID_4",
    },
    {
      id: 5,
      thumbnail: "/about-image.jpg",
      title: "Company Event",
      url: "https://www.youtube.com/watch?v=VIDEO_ID_5",
    },
    {
      id: 6,
      thumbnail: "/team.jpg",
      title: "Annual Function",
      url: "https://www.youtube.com/watch?v=VIDEO_ID_6",
    },
  ],

  events: [
    {
      id: 1,
      image: "/about-image.jpg",
      title: "Corporate Annual Meeting",
      date: "15 July 2026",
    },
    {
      id: 2,
      image: "/team.jpg",
      title: "Recruitment Drive",
      date: "20 July 2026",
    },
    {
      id: 3,
      image: "/about-image.jpg",
      title: "Employee Training",
      date: "28 July 2026",
    },
    {
      id: 4,
      image: "/team.jpg",
      title: "Client Conference",
      date: "04 August 2026",
    },
    {
      id: 5,
      image: "/about-image.jpg",
      title: "CSR Activity",
      date: "15 August 2026",
    },
    {
      id: 6,
      image: "/team.jpg",
      title: "Team Building",
      date: "28 August 2026",
    },
  ],
};

export default function GalleryPage() {
  const [activeTab, setActiveTab] = useState("images");

  // Lightbox
  const [selectedImage, setSelectedImage] = useState(null);

  // Show only first 2 rows
  const [visibleItems, setVisibleItems] = useState(6);

  const currentData = useMemo(() => {
    return galleryData[activeTab];
  }, [activeTab]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);

    // Every tab starts with only 2 rows
    setVisibleItems(6);
  };

  const handleLoadMore = () => {
    setVisibleItems((prev) => prev + 6);
  };

  return (
    <div className="min-h-screen bg-white">

      <PageBanner
        title="Gallery"
        image="/about-image.jpg"
        description="Explore moments that reflect our commitment, workforce excellence, successful projects, client partnerships and professional service delivery across multiple industries."
        breadcrumbs={[
          {
            label: "Home",
            href: "/",
          },
          {
            label: "Gallery",
          },
        ]}
      />

      <div className="max-w-7xl mx-auto px-5 py-4">
        <div className="mb-12 flex justify-center">

          <div className="flex gap-3 rounded-2xl border border-[#E5EAF3] bg-white p-2 shadow-sm">

            {[
              { key: "images", label: "Images" },
              { key: "videos", label: "Videos" },
              { key: "events", label: "Events" },
            ].map((tab) => (

              <button
                key={tab.key}
                onClick={() => handleTabChange(tab.key)}
                className={`
          min-w-[140px]
          rounded-xl
          px-8
          py-3
          text-base
          font-semibold
          transition-all
          duration-300

          ${activeTab === tab.key
                    ? "bg-[#0D3B8E] text-white shadow-lg"
                    : "text-gray-600 hover:bg-[#EEF4FF]"
                  }
        `}
              >
                {tab.label}
              </button>

            ))}

          </div>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {currentData.slice(0, visibleItems).map((item) => {

            if (activeTab === "images") {

              return (

                <div
                  key={item.id}
                  onClick={() => setSelectedImage(item.image)}
                  className="
                    group
                    cursor-pointer
                    overflow-hidden
                    rounded-2xl
                    border
                    border-[#E5EAF3]
                    bg-white
                    shadow-sm
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:shadow-xl
                  "
                >

                  <div className="relative h-64 overflow-hidden">

                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="
                        object-cover
                        transition-transform
                        duration-500
                        group-hover:scale-110
                      "
                    />

                  </div>

                  <div className="p-4">

                    <h3 className="font-semibold text-[#0D3B8E]">
                      {item.title}
                    </h3>

                  </div>

                </div>

              );

            }

            if (activeTab === "videos") {

              return (

                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    group
                    overflow-hidden
                    rounded-2xl
                    border
                    border-[#E5EAF3]
                    bg-white
                    shadow-sm
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:shadow-xl
                  "
                >

                  <div className="relative h-64 overflow-hidden">

                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      className="
                        object-cover
                        transition-transform
                        duration-500
                        group-hover:scale-110
                      "
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">

                      <div
                        className="
                          flex
                          h-16
                          w-16
                          items-center
                          justify-center
                          rounded-full
                          bg-white
                          text-2xl
                          text-[#0D3B8E]
                          shadow-lg
                        "
                      >
                        ▶
                      </div>

                    </div>

                  </div>

                  <div className="p-4">

                    <h3 className="font-semibold text-[#0D3B8E]">
                      {item.title}
                    </h3>

                  </div>

                </a>

              );

            }


            return (

              <div
                key={item.id}
                className="
                  group
                  overflow-hidden
                  rounded-2xl
                  border
                  border-[#E5EAF3]
                  bg-white
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-xl
                "
              >

                <div className="relative h-64 overflow-hidden">

                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="
                      object-cover
                      transition-transform
                      duration-500
                      group-hover:scale-110
                    "
                  />

                </div>

                <div className="p-5">

                  <h3 className="font-semibold text-[#0D3B8E]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {item.date}
                  </p>

                </div>

              </div>

            );

          })}

        </div>

        {currentData.length === 0 && (
          <div className="py-16 text-center">

            <h3 className="text-2xl font-bold text-gray-700">
              No Gallery Found
            </h3>

            <p className="mt-3 text-gray-500">
              There are no items available in this category.
            </p>

          </div>
        )}

        {visibleItems < currentData.length && (

          <div className="mt-12 flex justify-center">

            <button
              onClick={handleLoadMore}
              className="
                rounded-xl
                bg-[#0D3B8E]
                px-8
                py-3
                font-semibold
                text-white
                transition-all
                duration-300
                hover:bg-[#0A2F75]
                hover:-translate-y-1
                hover:shadow-xl
              "
            >
              Load More
            </button>

          </div>

        )}

      </div>

      {selectedImage && (

        <div
          className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center p-5"
          onClick={() => setSelectedImage(null)}
        >

          <button
            className="
              absolute
              right-6
              top-6
              text-5xl
              text-white
              transition
              hover:text-red-400
            "
          >
            ×
          </button>

          <div
            className="relative w-full max-w-5xl h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >

            <Image
              src={selectedImage}
              alt="Gallery Image"
              fill
              className="object-contain"
              priority
            />

          </div>

        </div>

      )}

    </div>
  );
}