"use client";

import { useEffect, useRef } from "react";

type Experience = {
  role: string;
  company: string;
  period: string;
  desc: string;
};

const experiences: Experience[] = [
  {
    role: "Software Engineer",
    company: "Freelancer",
    period: "Nov 2023 — Sekarang",
    desc: "Membangun dan mengelola berbagai aplikasi modern untuk klien, memastikan tampilan responsif, performa optimal, dan pengalaman pengguna yang menyenangkan.",
  },
  {
    role: "Web Programmer (Internship)",
    company: "PT. Maxxima Innovative Engineering",
    period: "Agu 2023 — Okt 2023 • 3 bulan",
    desc: "Terlibat dalam pengembangan aplikasi web, membantu implementasi fitur baru, serta mempelajari praktik terbaik dalam pengembangan frontend.",
  },
  {
    role: "Frontend Developer (Internship)",
    company: "Sagara Technology Bandung",
    period: "Mar 2023 — Apr 2023 • 1 bulan",
    desc: "Mendesain dan membangun antarmuka web yang responsif, meningkatkan pengalaman pengguna pada aplikasi internal perusahaan.",
  },
  {
    role: "Website Developer (Internship)",
    company: "PT. Langgeng Sejahtera Kreasi Komputasi",
    period: "Okt 2022 — Mar 2023 • 6 bulan",
    desc: "Berkolaborasi dalam tim untuk membangun fitur frontend dan memperbaiki tampilan website agar lebih intuitif dan modern.",
  },
];

export default function Experience() {
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    itemsRef.current.forEach((item) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              item.style.opacity = "1";
              item.style.transform = "translateY(0)";
            } else {
              item.style.opacity = "0";
              item.style.transform = "translateY(30px)";
            }
          });
        },
        { threshold: 0.2 },
      );

      observer.observe(item);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section className="bg-[#f3ece4] pb-10 md:min-h-screen relative md:pb-48 font-body">
      <div className="max-w-7xl mx-auto px-6">
        {/* TITLE */}
        <div className="mb-12 md:mb-20">
          <p className="font-heading text-xs md:text-sm tracking-[0.4em] text-[#8a7c6b] mb-4 md:mb-6">
            EXPERIENCE
          </p>

          <h2 className="font-body text-3xl md:text-5xl font-semibold text-[#2f2f2f] leading-snug">
            Perjalanan profesional dan pengalaman yang membentuk keahlian saya.
          </h2>
        </div>

        {/* EXPERIENCE LIST */}
        <div className="relative border-l border-[#d9cec2] pl-6 md:pl-[38px] space-y-12 md:space-y-16">
          {experiences.map((exp, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) itemsRef.current[index] = el;
              }}
              className="relative opacity-0 translate-y-[30px] transition-all duration-1000 ease-out"
            >
              <span className="absolute -left-[29px] md:-left-[45px] top-2 w-2.5 h-2.5 md:w-3 md:h-3 bg-[#2f2f2f] rounded-full"></span>

              <p className="text-xs md:text-sm text-[#8a7c6b] mb-1 md:mb-2">
                {exp.period}
              </p>

              <h3 className="text-xl md:text-2xl font-medium text-[#2f2f2f]">
                {exp.role}
              </h3>

              <p className="text-sm md:text-base text-[#8a7c6b] mb-2 md:mb-3">
                {exp.company}
              </p>

              <p className="text-sm md:text-base text-[#5c5347] leading-relaxed max-w-xl">
                {exp.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
