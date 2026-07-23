import Image from "next/image";

export default function AccredianEdgeSection() {
  return (
    <div id="accredianEdge" className="mt-12 px-4 md:px-8 xl:px-12 scroll-mt-20">
      <div className="text-center pb-8 mx-2">
        <h2 className="text-2xl md:text-4xl font-semibold text-gray-900 leading-tight">
          The <span className="text-universal">Accredian Edge</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-700 mt-3 m-auto mx-1">
          Key Aspects of <span className="text-universal">Our Strategic Training</span>
        </p>
      </div>
      <div className="w-full hidden sm:flex justify-center items-center mb-8">
        <Image
          src="/accredian-edge-usp-v3.svg"
          alt="Our Solutions"
          width={1200}
          height={400}
          className="w-[100%] h-auto rounded-lg"
        />
      </div>
      <div className="flex sm:hidden w-full justify-center items-center mb-8">
        <Image
          src="/accredian-edge-usp-mobile.svg"
          alt="Our Solutions"
          width={400}
          height={600}
          className="w-[100%] h-auto rounded-lg"
        />
      </div>
    </div>
  );
}
