import bg from "../assets/services-bg.png";
import briefcase from "../assets/briefcase.png";

export default function CareersHero() {
  return (
    <section className="bg-black px-6 py-16">
      <div className="relative max-w-7xl mx-auto bg-[#111] rounded-[40px] overflow-hidden px-12 py-16">

      
        <img src={bg} className="absolute inset-0 w-full h-full opacity-20 z-0" />

       
        <div className="relative z-10 flex justify-between items-center">

          <div className="max-w-xl">
            <h1 className="text-4xl font-semibold text-white">
              Build the Future with Us
            </h1>

            <p className="text-gray-400 mt-4 text-sm">
              We’re a team of builders, thinkers, and explorers using AI,
              machine learning, and blockchain to solve meaningful problems.
            </p>

            <button className="mt-6 bg-blue-600 px-5 py-3 rounded-lg">
              Explore Open Positions
            </button>
          </div>

          <img src={briefcase} className="w-[300px]" />
        </div>
      </div>
    </section>
  );
}