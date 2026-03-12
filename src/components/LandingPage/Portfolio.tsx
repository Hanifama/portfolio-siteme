"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { FiArrowRight } from "react-icons/fi";
import Image from "next/image";

export default function Portfolio() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [imageIndex, setImageIndex] = useState(0);

  const image = portfolioData[imageIndex].cover;

  const toggleAccordion = (index: number) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
      setImageIndex(index);
    }
  };

  // AUTO IMAGE ROTATE
  useEffect(() => {
    if (activeIndex !== null) return;

    const interval = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % portfolioData.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [activeIndex]);

  return (
    <section className="bg-[#f3ece4] py-20 md:py-32 relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* TITLE */}
        <div className="mb-14 md:mb-20">
          <p className="font-heading text-xs md:text-sm tracking-[0.4em] text-[#8a7c6b] mb-4 md:mb-6">
            PROYEK TERPILIH
          </p>

          <h2 className="font-body text-3xl md:text-5xl font-semibold text-[#2f2f2f] leading-snug">
            Beberapa proyek yang pernah saya kerjakan.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* IMAGE LEFT */}
          <div className="relative md:sticky md:top-32">
            <div className="relative w-full h-[260px] md:h-[520px] transition duration-500">
              <Image
                src={image}
                alt="Portfolio preview"
                fill
                style={{ objectFit: "contain" }}
                className="rounded-lg"
              />
            </div>
          </div>

          {/* ACCORDION */}
          <div className="divide-y divide-[#d9cec2]">
            {portfolioData.map((item, index) => {
              const number = String(index + 1).padStart(2, "0");
              const isActive = activeIndex === index;

              return (
                <div key={index} className="py-5 md:py-6 font-body">
                  {/* HEADER */}
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex items-start justify-between text-left gap-6"
                  >
                    <div>
                      <p className="text-xs md:text-sm text-[#8a7c6b] mb-1 md:mb-2">
                        {number} • {item.date}
                      </p>

                      <h3 className="text-xl md:text-2xl text-[#2f2f2f] font-semibold">
                        {item.title}
                      </h3>

                      <p className="text-xs md:text-sm text-[#8a7c6b] mt-1">
                        {item.tools.join(" • ")}
                      </p>
                    </div>

                    <span
                      className={`text-[#8a7c6b] text-xl md:text-2xl transition-transform duration-300 ${
                        isActive ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>

                  {/* CONTENT */}
                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${
                      isActive ? "max-h-[400px] mt-5 md:mt-6" : "max-h-0"
                    }`}
                  >
                    <div className="space-y-4">
                      <p className="text-sm md:text-base text-[#5c5347]">
                        {item.desc}
                      </p>

                      <Link
                        href={`/project/${item.slug}`}
                        className="inline-flex items-center gap-2 text-xs md:text-sm text-[#2f2f2f] border border-[#2f2f2f] px-4 md:px-5 py-2 rounded-full transition hover:bg-[#2f2f2f] hover:text-white"
                      >
                        Lihat Detail
                        <FiArrowRight className="text-sm transition-transform duration-300" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
