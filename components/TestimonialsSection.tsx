"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";
import { testimonials } from "@/lib/content";

export default function TestimonialsSection() {
  return (
    <div id="testimonials" className="testimonials w-full mt-16 sm:mt-20 flex flex-col items-center scroll-mt-20">
      <div className="text-center mb-10 mx-2">
        <h2 className="text-2xl sm:text-4xl font-semibold text-gray-900 leading-tight">
          Testimonials from <span className="text-universal">Our Partners</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-700 mt-3">
          What <span className="text-universal">Our Clients</span> Are Saying
        </p>
      </div>
      <div className="w-full px-4">
        <Swiper
          modules={[Pagination]}
          spaceBetween={10}
          slidesPerView={1}
          pagination={{ clickable: true }}
          breakpoints={{
            640: {
              slidesPerView: 2,
            },
          }}
          className="pb-12"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i} className="flex h-auto">
              <div className="bg-white border border-gray-300 rounded-xl p-6 flex flex-row items-center w-full min-h-[250px] flex-grow">
                <div className="w-full flex flex-col justify-start items-start pl-6 h-full">
                  <div className="h-16 mb-4 flex items-center gap-4">
                    <Image
                      src={t.logo}
                      alt={t.alt}
                      width={56}
                      height={56}
                      className="h-14 w-14 object-contain"
                    />
                  </div>
                  <p className="text-neutral-600 text-base font-light">&quot;{t.quote}&quot;</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
