import { stats } from "@/lib/content";

export default function StatsSection() {
  return (
    <div id="stats" className="tools w-full overflow-hidden flex flex-col items-center mt-8 sm:mt-28 px-4 capitalize scroll-mt-20">
      <div className="text-center mb-6 mx-2">
        <h2 className="text-2xl mx-1 sm:text-4xl font-semibold text-gray-900 leading-tight">
          Our<span className="text-universal"> Track Record</span>
        </h2>
        <p className="text-sm sm:text-lg text-gray-700 mt-3 m-auto mx-1">
          The Numbers Behind <span className="text-universal">Our Success</span>
        </p>
      </div>
      <div className="w-full flex justify-center p-4 text-center">
        <div>
          <div className="hidden sm:flex justify-start p-4 gap-10 rounded-xl">
            {stats.map((stat, i) => (
              <div
                key={stat.value}
                className={`flex flex-col justify-start gap-4 items-center ${i < stats.length - 1 ? "border-r-2 pr-4" : "pr-4"}`}
              >
                <div className="flex justify-center items-center text-2xl text-universal font-semibold w-24 h-15 bg-blue-100 p-2 rounded-full">
                  <h2 className="text-center">{stat.value}</h2>
                </div>
                <div>
                  <p className="max-w-[300px]">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="sm:hidden grid grid-cols-1 p-4 gap-10 rounded-xl">
            {stats.map((stat, i) => (
              <div
                key={stat.value}
                className={`flex justify-start items-center text-left gap-4 ${i < stats.length - 1 ? "border-b-2 pb-4" : ""}`}
              >
                <div className="flex justify-center items-center text-universal text-center font-semibold w-full max-w-[70px] bg-blue-100 p-2 rounded-full">
                  <h2 className="text-md md:text-2xl">{stat.value}</h2>
                </div>
                <div>
                  <p className="text-md md:text-2xl">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
