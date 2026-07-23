"use client";

import Image from "next/image";
import { courseCards } from "@/lib/content";

interface CourseSegmentationSectionProps {
  onEnquire: () => void;
}

export default function CourseSegmentationSection({ onEnquire }: CourseSegmentationSectionProps) {
  return (
    <section className="mt-12 sm:mt-28 md:mx-16 mb-10 bg-white text-center font-circular">
      <div className="text-center mb-10 mx-2">
        <h2 className="text-2xl md:text-4xl font-semibold text-gray-900 leading-tight">
          Tailored <span className="text-universal">Course Segmentation</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-700 mt-3 m-auto mx-1">
          Explore <span className="text-universal">Custom-fit Courses</span> Designed to Address Every Professional Focus
        </p>
      </div>
      <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 px-6">
        {courseCards.map((card) => (
          <div key={card.title} className="bg-white rounded-lg shadow-lg border border-gray-300">
            <Image
              src={card.image}
              alt={card.title}
              width={400}
              height={160}
              style={{ width: "auto", height: "auto" }}
              className="w-full h-40 object-cover rounded-t-lg mb-4"
            />
            <h4 className="text-xl font-medium text-universal px-6">{card.title}</h4>
            <p className="text-gray-600 hidden sm:block mt-2 text-sm px-6 pb-6">{card.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
