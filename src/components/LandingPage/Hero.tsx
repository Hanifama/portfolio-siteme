"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Hero() {
  const heroSection = useRef<HTMLElement | null>(null);
  const glow = useRef<HTMLDivElement | null>(null);
  const text1 = useRef<HTMLHeadingElement | null>(null);
  const text2 = useRef<HTMLHeadingElement | null>(null);
  const heroImage = useRef<HTMLImageElement | null>(null);
  const infoLeft = useRef<HTMLDivElement | null>(null);
  const infoRight = useRef<HTMLDivElement | null>(null);

  const resetHero = () => {
    if (!glow.current) return;

    glow.current.style.opacity = "0";

    if (text1.current) {
      text1.current.style.opacity = "0";
      text1.current.style.transform = "translateY(50px)";
    }

    if (text2.current) {
      text2.current.style.opacity = "0";
      text2.current.style.transform = "translateX(50px)";
    }

    if (heroImage.current) {
      heroImage.current.style.opacity = "0";
      heroImage.current.style.transform = "translateY(50px)";
    }

    if (infoLeft.current) {
      infoLeft.current.style.opacity = "0";
      infoLeft.current.style.transform = "translateY(50px)";
    }

    if (infoRight.current) {
      infoRight.current.style.opacity = "0";
      infoRight.current.style.transform = "translateY(50px)";
    }
  };

  useEffect(() => {
    resetHero();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              glow.current!.style.opacity = "0.4";
            }, 100);

            setTimeout(() => {
              text1.current!.style.opacity = "1";
              text1.current!.style.transform = "translateY(0)";
            }, 200);

            setTimeout(() => {
              text2.current!.style.opacity = "1";
              text2.current!.style.transform = "translateX(0)";
            }, 400);

            setTimeout(() => {
              heroImage.current!.style.opacity = "1";
              heroImage.current!.style.transform = "translateY(0)";
            }, 600);

            setTimeout(() => {
              infoLeft.current!.style.opacity = "1";
              infoLeft.current!.style.transform = "translateY(0)";
            }, 800);

            setTimeout(() => {
              infoRight.current!.style.opacity = "1";
              infoRight.current!.style.transform = "translateY(0)";
            }, 1000);
          } else {
            resetHero();
          }
        });
      },
      { threshold: 0.2 },
    );

    if (heroSection.current) {
      observer.observe(heroSection.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroSection}
      className="bg-[#e9dfd3] min-h-screen flex items-center justify-center relative z-0 overflow-hidden font-body"
    >
      <div className="max-w-6xl mx-auto text-center relative px-6">
        <div className="relative flex flex-col items-center justify-center md:flex-row mt-16 md:mt-20">
          {/* GLOW */}
          <div
            ref={glow}
            className="absolute w-[260px] h-[260px] md:w-[460px] md:h-[460px] bg-[#c6b8a7] rounded-full blur-3xl opacity-0"
            style={{ transition: "all 1.5s ease-out" }}
          />

          {/* SOFTWARE */}
          <h1
            ref={text1}
            className="font-heading absolute md:fixed top-10 md:top-12 text-[50px] md:text-[120px] tracking-[0.25em] text-[#3a332c]/20 select-none opacity-0"
            style={{
              transition: "all 1.5s ease-out",
              transform: "translateY(50px)",
            }}
          >
            SOFTWARE
          </h1>

          {/* DEVELOPER */}
          <h1
            ref={text2}
            className="font-heading absolute md:fixed top-[80px] md:top-[170px] right-0 md:right-[380px] text-[24px] md:text-[50px] tracking-[0.25em] text-[#3a332c]/20 select-none opacity-0"
            style={{
              transition: "all 1.5s ease-out",
              transform: "translateX(50px)",
            }}
          >
            DEVELOPER
          </h1>

          {/* IMAGE */}
          <div
            ref={heroImage}
            className="relative z-10 mt-40 md:mt-0 -mb-20 md:-mb-60 drop-shadow-[0_30px_60px_rgba(0,0,0,0.35)] opacity-0"
            style={{ transition: "all 1.5s ease-out" }}
          >
            <Image
              src="/Assets/images/picture.png"
              alt="Harist"
              width={520}
              height={520}
              className="w-full h-auto"
            />
          </div>

          {/* INFO LEFT */}
          <div
            ref={infoLeft}
            className="hidden md:block absolute md:fixed -bottom-30 md:bottom-10 left-6 md:left-10 text-left text-[#3a332c] text-xl md:text-5xl font-heading opacity-0"
            style={{ transition: "all 1.5s ease-out" }}
          >
            <p className="font-semibold">Fullstack</p>
            <p className="opacity-70">Developer</p>
          </div>

          {/* INFO RIGHT */}
          <div
            ref={infoRight}
            className="absolute md:fixed -bottom-30 md:bottom-10 right-6 md:right-10 text-right text-[#3a332c] opacity-0"
            style={{ transition: "all 1.5s ease-out" }}
          >
            <p className="font-script text-2xl md:text-4xl">Harist</p>
            <p className="font-body text-sm md:text-xl opacity-70">Fadlilah</p>
          </div>

          {/* FADE */}
          <div className="absolute bottom-0 w-full h-32 md:h-40 bg-gradient-to-t from-[#e9dfd3] to-transparent"></div>
        </div>
      </div>
    </section>
  );
}
