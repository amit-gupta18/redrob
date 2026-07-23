import Image from "next/image";
import { clientLogos } from "@/lib/content";

export default function ClientsSection() {
  return (
    <div id="clients" className="mt-8 sm:mt-28 xl:px-12 px-4 text-center scroll-mt-20">
      <div className="text-center mx-2">
        <h2 className="text-2xl sm:text-4xl font-semibold text-gray-900 leading-tight">
          Our Proven <span className="text-universal">Partnerships</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-700 mt-3 m-auto">
          Successful Collaborations With the <span className="text-universal">Industry&apos;s Best</span>
        </p>
      </div>
      <div className="w-full flex justify-center items-center mt-2">
        <ul className="hidden sm:grid grid-cols-3 md:grid-cols-6 gap-6 md:gap-8 xl:gap-12">
          {clientLogos.map((logo) => (
            <li key={logo.alt} className="flex justify-center items-center sm:p-4">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={96}
                height={96}
                className="object-contain w-14 h-14 sm:w-24 sm:h-24 md:w-24 md:h-24"
              />
            </li>
          ))}
        </ul>
        <div className="sm:hidden overflow-hidden relative w-full">
          <div className="flex mt-4 whitespace-nowrap animate-marquee">
            {[...clientLogos, ...clientLogos].map((logo, i) => (
              <div key={`${logo.alt}-${i}`} className="flex justify-center items-center px-8">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={56}
                  height={56}
                  className="w-14 h-14 object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
