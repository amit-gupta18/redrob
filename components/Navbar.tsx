"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { navLinks } from "@/lib/content";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((link) => link.href.replace("#", ""));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(`#${section}`);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white shadow-md py-6 px-6 md:px-14">
      <div className="max-w-[85rem] mx-auto flex justify-between items-center">
        <a href="#home">
          <Image src="/logo.webp" alt="logo" width={124} height={32} style={{ width: "auto", height: "auto" }} className="w-[124px] h-[32px]" />
        </a>
        <ul className="hidden md:flex justify-end items-center flex-1 space-x-8">
          {navLinks.map((link) => (
            <li
              key={link.href}
              className={`text-[16px] font-circular font-normal cursor-pointer ${
                activeSection === link.href
                  ? "text-universal font-semibold border-b-[3px] border-universal"
                  : "text-black"
              }`}
            >
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="text-black cursor-pointer">
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth="2"
              viewBox="0 0 24 24"
              className="w-8 h-8"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
          {isOpen && (
            <div className="absolute top-[88px] right-5 bg-white shadow-lg p-6 rounded-xl z-50">
              <ul className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <li key={link.href} className="text-[16px] font-circular text-black cursor-pointer">
                    <a
                      className={
                        activeSection === link.href
                          ? "text-universal font-semibold border-b-[2px] border-universal"
                          : "text-black"
                      }
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
