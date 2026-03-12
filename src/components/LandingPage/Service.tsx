"use client";

import { useEffect, useRef } from "react";

type Service = {
  title: string;
  desc: string;
};

const services: Service[] = [
  {
    title: "MARKETING",
    desc: "Membantu brand Anda menjangkau audiens lebih luas dan membangun hubungan yang kuat dan berkesinambungan dengan pelanggan.",
  },
  {
    title: "ADVERTISING",
    desc: "Meningkatkan visibilitas brand Anda dan menarik lebih banyak pelanggan melalui kampanye iklan yang tepat sasaran.",
  },
  {
    title: "CREATIVE",
    desc: "Membantu brand Anda bercerita dengan desain kreatif yang menarik, meningkatkan daya tarik dan identitas visual.",
  },
  {
    title: "IT & TEKNOLOGI",
    desc: "Menyediakan solusi digital untuk meningkatkan efisiensi bisnis, otomatisasi proses, dan penerapan teknologi modern.",
  },
];

export default function Service() {
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    cardsRef.current.forEach((card, index) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setTimeout(() => {
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
              }, index * 150);
            } else {
              card.style.opacity = "0";
              card.style.transform = "translateY(30px)";
            }
          });
        },
        { threshold: 0.2 },
      );

      observer.observe(card);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section className="bg-[#e9dfd3] py-20 md:py-32 relative font-body">
      <div className="max-w-7xl mx-auto px-6">
        {/* TITLE */}
        <div className="relative text-center mb-16 md:mb-24">
          <h2 className="font-heading text-[34px] md:text-[50px] tracking-[0.04em] leading-tight md:leading-none text-[#3c3c3c]/80">
            BAGAIMANA SAYA BISA MEMBANTU ANDA?
          </h2>

          <span className="font-script absolute left-1/2 -translate-x-1/2 top-16 md:top-6 text-[#f59e0b] text-2xl md:text-5xl">
            Our Services
          </span>
        </div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="bg-white/40 backdrop-blur rounded-2xl p-6 md:p-8 border border-[#d8d2c8] hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 opacity-0 translate-y-[30px]"
            >
              <h3 className="font-heading text-2xl md:text-3xl tracking-wide text-[#3a3a3a] mb-3 md:mb-4">
                {service.title}
              </h3>

              <p className="font-body text-[#6b6b6b] mb-6 md:mb-8 leading-relaxed text-sm md:text-base">
                {service.desc}
              </p>

              <button className="font-body bg-[#f59e0b] text-white px-5 md:px-6 py-2.5 md:py-3 rounded-full flex items-center gap-2 md:gap-3 hover:gap-5 transition-all text-sm md:text-base">
                Lihat Layanan →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
