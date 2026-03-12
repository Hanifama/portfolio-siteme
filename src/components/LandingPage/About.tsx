"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function About() {
  const aboutSection = useRef<HTMLElement | null>(null);

  const image = useRef<HTMLDivElement | null>(null);
  const label = useRef<HTMLParagraphElement | null>(null);
  const title = useRef<HTMLHeadingElement | null>(null);
  const text = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          if (
            !image.current ||
            !label.current ||
            !title.current ||
            !text.current
          )
            return;

          // reset
          image.current.style.opacity = "0";
          image.current.style.transform = "translateX(-40px)";

          label.current.style.opacity = "0";
          label.current.style.transform = "translateY(30px)";

          title.current.style.opacity = "0";
          title.current.style.transform = "translateY(30px)";

          text.current.style.opacity = "0";
          text.current.style.transform = "translateY(30px)";

          // animation stagger
          setTimeout(() => {
            image.current!.style.opacity = "1";
            image.current!.style.transform = "translateX(0)";
          }, 0);

          setTimeout(() => {
            label.current!.style.opacity = "1";
            label.current!.style.transform = "translateY(0)";
          }, 200);

          setTimeout(() => {
            title.current!.style.opacity = "1";
            title.current!.style.transform = "translateY(0)";
          }, 400);

          setTimeout(() => {
            text.current!.style.opacity = "1";
            text.current!.style.transform = "translateY(0)";
          }, 600);
        });
      },
      { threshold: 0.3 },
    );

    if (aboutSection.current) {
      observer.observe(aboutSection.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={aboutSection}
      id="aboutSection"
      className="bg-[#f3ece4] py-20 md:py-32 relative font-body"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        {/* TEXT CONTENT */}
        <div>
          <p
            ref={label}
            className="font-heading text-xs md:text-sm tracking-[0.35em] text-[#8a7c6b] mb-4 opacity-0"
            style={{
              transition: "all 1s ease-out",
              transform: "translateY(30px)",
            }}
          >
            ABOUT
          </p>

          <h2
            ref={title}
            className="font-body text-3xl md:text-5xl font-semibold text-[#2f2a24] leading-snug md:leading-tight mb-6 md:mb-8 opacity-0"
            style={{
              transition: "all 1s ease-out",
              transform: "translateY(30px)",
            }}
          >
            &quot;Desain bukan sekadar tampilan, tapi bagaimana ia
            bekerja.&quot;
          </h2>

          <p
            ref={text}
            className="font-body text-[#6f665c] leading-relaxed text-base md:text-lg max-w-xl opacity-0"
            style={{
              transition: "all 1s ease-out",
              transform: "translateY(30px)",
            }}
          >
            Saya Harist, seorang fullstack developer yang berfokus pada
            pengembangan aplikasi modern. Saya membangun solusi digital yang
            responsif, efisien, dan mudah digunakan dengan memanfaatkan
            teknologi terkini.
          </p>
        </div>

        {/* IMAGE */}
        <div
          ref={image}
          className="opacity-0"
          style={{
            transition: "all 1s ease-out",
            transform: "translateX(-40px)",
          }}
        >
          <div className="relative overflow-hidden rounded-2xl w-full max-w-xs mx-auto">
            <Image
              src="/Assets/images/picture-about.jpg"
              alt="About"
              width={400}
              height={500}
              className="w-full h-auto object-cover rounded-2xl"
            />

            {/* subtle overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
