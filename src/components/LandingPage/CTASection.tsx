"use client";

import { useEffect, useRef, useState } from "react";

export default function CTASection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;

    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.3 },
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-[#f3ece4] relative pb-16 md:pb-20 font-body">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={wrapperRef}
          className={`bg-[#2f2f2f] text-center rounded-3xl py-14 md:py-20 px-6 md:px-8 shadow-xl transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p
            className={`font-heading text-xs md:text-sm tracking-[0.4em] text-[#cfc6ba] mb-6 md:mb-8 transition-all duration-700 delay-100 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            KONSULTASI GRATIS
          </p>

          <h2
            className={`font-body text-2xl md:text-5xl font-semibold leading-snug md:leading-tight mb-5 md:mb-6 transition-all duration-700 delay-200 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <span className="block text-white mb-1 md:mb-2">
              Punya Ide Proyek Digital?
            </span>

            <span className="block text-[#e9dfd3] text-2xl md:text-5xl">
              Diskusikan Sekarang, Gratis!
            </span>
          </h2>

          <p
            className={`font-body text-[#cfc6ba] text-sm md:text-base max-w-xl mx-auto mb-8 md:mb-12 leading-relaxed transition-all duration-700 delay-300 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            Sedang merencanakan website, aplikasi, atau produk digital? Yuk,
            kita bicarakan kebutuhan dan tujuan proyek Anda tanpa biaya dan
            tanpa komitmen. Hanya obrolan santai untuk menemukan solusi digital
            terbaik.
          </p>

          <div
            className={`flex flex-col sm:flex-row justify-center gap-3 md:gap-4 transition-all duration-700 delay-500 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <a
              href="#contact"
              className="bg-[#e9dfd3] text-[#2f2f2f] px-6 md:px-8 py-3 md:py-4 rounded-full text-sm md:text-base font-medium hover:opacity-90 transition"
            >
              Mulai Konsultasi
            </a>

            <a
              href="#portfolio"
              className="border border-[#e9dfd3] text-[#e9dfd3] px-6 md:px-8 py-3 md:py-4 rounded-full text-sm md:text-base font-medium hover:bg-[#e9dfd3] hover:text-[#2f2f2f] transition"
            >
              Lihat Portfolio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
