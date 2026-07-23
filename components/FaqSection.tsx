"use client";

import { useState } from "react";
import { faqTabs, faqs } from "@/lib/content";

interface FaqSectionProps {
  onEnquire: () => void;
}

export default function FaqSection({ onEnquire }: FaqSectionProps) {
  const [activeTab, setActiveTab] = useState(faqTabs[0]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div id="faqs" className="w-full flex justify-center mt-16 sm:mt-16 md:py-12 xl:px-12 px-4 scroll-mt-20">
      <div className="w-full max-w-[85rem]">
        <div className="w-full text-center">
          <h2 className="text-2xl mx-1 md:text-4xl font-semibold text-gray-900 leading-tight">
            Frequently Asked <span className="text-universal">Questions</span>
          </h2>
        </div>
        <div className="flex gap-4 mt-8 md:mt-12 md:flex-row flex-col">
          <div className="w-full md:flex-[0.3] relative">
            <div className="no-scrollbar md:max-w-sm md:px-4 py-2 flex flex-row md:flex-col items-center gap-4 md:gap-6 max-w-[90vw] overflow-x-auto">
              {faqTabs.map((tab) => (
                <div
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setOpenIndex(null);
                  }}
                  className={`w-full max-w-[280px] rounded-md px-4 py-4 text-center cursor-pointer ${
                    activeTab === tab
                      ? "drop-shadow-lg md:drop-shadow-xl bg-white border text-universal"
                      : "border-2 border-neutral-300 text-neutral-500"
                  }`}
                >
                  <h1 className="text-sm whitespace-nowrap max-md:text-nowrap lg:text-lg font-medium">
                    {tab}
                  </h1>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full md:flex-[0.7] md:px-4 flex flex-col">
            {faqs[activeTab]?.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md mb-4 border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-4 text-left cursor-pointer"
                >
                  <h1 className="text-lg font-medium w-full h-full">{faq.question}</h1>
                  <svg
                    className={`w-5 h-5 transform transition-transform ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z" />
                  </svg>
                </button>
                {openIndex === index && (
                  <div className="px-4 pb-4">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
            <div className="flex justify-center mt-6">
              <button
                onClick={onEnquire}
                className="px-6 py-3 bg-universal text-white font-medium rounded-lg shadow-md transition duration-300 cursor-pointer"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
