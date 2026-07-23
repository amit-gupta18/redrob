import Image from "next/image";

export default function CatSection() {
  return (
    <section id="cat" className="w-full mt-12 sm:mt-24 py-4 flex flex-col items-center second-bg-grad scroll-mt-20">
      <div className="text-center mx-2">
        <h2 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight">
          The <span className="text-universal">CAT Framework</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-700 mt-3 m-auto">
          Our Proven Approach to <span className="text-universal">Learning Excellence</span>
        </p>
      </div>
      <div className="w-full flex justify-center mt-16">
        <Image
          src="/catV2.svg"
          alt="Our Solutions"
          width={900}
          height={500}
          className="w-[90%] sm:w-[70%] h-auto rounded-lg"
        />
      </div>
    </section>
  );
}
