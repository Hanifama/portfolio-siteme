"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import { FiArrowLeft, FiTool, FiTag } from "react-icons/fi";

import { portfolioData } from "@/data/portfolio";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function ProjectDetail({
  params,
}: {
  params: { slug: string };
}) {
  const project = portfolioData.find((p) => p.slug === params.slug);

  if (!project) return notFound();

  return (
    <main className="bg-[#f3ece4]">
      {/* HERO */}
      <div className="relative">
        <div className="h-60 bg-[#f3ece4]" />

        <div className="absolute inset-0 max-w-6xl mx-auto px-6 py-12">
          <Link
            href="/"
            className="flex items-center gap-2 text-gray-600 hover:gap-3 transition-all"
          >
            <FiArrowLeft />
            Back
          </Link>

          <div className="mt-14 text-right">
            <h1 className="text-4xl font-semibold">{project.title}</h1>

            <p className="mt-3 text-gray-500">
              Published on <span className="font-medium">{project.date}</span>
            </p>
          </div>
        </div>
      </div>

      {/* TOOLS */}
      <div className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-3 flex-wrap">
          <FiTool className="text-gray-500" />
          <span className="text-gray-500">Tools :</span>

          {project.tools.map((tool, i) => (
            <span key={i} className="text-xs px-3 py-1 bg-gray-200 rounded-lg">
              {tool}
            </span>
          ))}
        </div>
      </div>

      {/* GALLERY SLIDER */}
      <div className="max-w-6xl mx-auto px-6 py-10">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={30}
          slidesPerView={1.2}
          centeredSlides={true}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 1.5 },
            1024: { slidesPerView: 2 },
          }}
        >
          {project.images.map((img, i) => (
            <SwiperSlide key={i}>
              <div className="overflow-hidden rounded-2xl shadow-lg relative bg-[#f3ece4] p-4">
                {/* Soft glow */}
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#e2d8cc] rounded-full blur-3xl opacity-30"></div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#d6cfc6] rounded-full blur-3xl opacity-30"></div>

                <div className="relative w-full rounded-xl overflow-hidden">
                  <Image
                    src={img}
                    alt={project.title}
                    width={1200} // default width untuk web screenshot
                    height={800} // default tinggi untuk web
                    className="w-full h-auto max-h-[700px] object-contain transition duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Introduce</h2>

          <p className="text-gray-600 leading-relaxed">{project.desc}</p>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-3">
            <FiTag />
            <h2 className="font-semibold">Tags</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, i) => (
              <span
                key={i}
                className="text-xs bg-gray-700 text-white px-3 py-1 rounded-lg"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="max-w-6xl mx-auto px-6 py-10 border-t text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Portfolio Harist Fadlilah
      </div>
    </main>
  );
}
