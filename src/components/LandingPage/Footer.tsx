"use client";

import { useEffect, useRef, useState } from "react";

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const el = footerRef.current;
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
    <footer
      ref={footerRef}
      className="bg-[#e9dfd3] pt-16 md:pt-20 pb-8 md:pb-10 relative font-body"
    >
      <div className="max-w-7xl mx-auto px-6 text-center md:text-left">
        {/* QUOTE */}
        <p
          className={`italic text-[#6b6b6b] text-sm md:text-base mb-6 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          &quot;Menciptakan pengalaman digital yang bersih dan elegan, satu
          proyek pada satu waktu.&quot;
        </p>

        {/* DIVIDER */}
        <div
          className={`border-t border-[#cfc7bd] pt-5 flex flex-col md:flex-row items-center justify-between text-[#6b6b6b] text-xs md:text-sm gap-3 md:gap-0 transition-all duration-700 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p>© {currentYear} Harist Fadlilah. Seluruh hak cipta dilindungi.</p>

          <div className="flex items-center gap-4">
            {/* LINK Linkedin */}
            <a
              href="https://www.linkedin.com/in/haristfh/"
              target="_blank"
              className={`hover:text-[#f59e0b] transition-all duration-700 delay-500 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              Linkedin
            </a>

            {/* LINK CV */}
            <a
              href="/Assets/cv-harist_fadlilah.pdf"
              target="_blank"
              className={`hover:text-[#f59e0b] font-semibold transition-all duration-700 delay-700 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
