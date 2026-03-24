import robot from "../assets/robot.png";
import dots from "../assets/dots.png";
import people from "../assets/people.png";

export default function Hero() {
  return (
    <section className="relative bg-black text-white overflow-hidden">

  
      <img
        src={dots}
        className="absolute inset-0 w-full h-full object-cover opacity-30 z-0"
      />

    
      <div className="relative z-10 max-w-7xl mx-auto px-12 py-20 flex items-center justify-between">

        <div className="max-w-xl">
          <h1 className="text-5xl font-bold leading-tight">
            Transforming Data <br />
            into{" "}
            <span className="bg-blue-600 px-3 py-1 rounded-lg">
              Decisions
            </span>
          </h1>

          <p className="text-gray-400 mt-4">
            Leverage the power of machine learning and AI to unlock insights and drive business growth
          </p>

          <button className="mt-6 bg-blue-600 px-5 py-3 rounded-lg hover:bg-blue-500">
            Book a Meeting
          </button>

          {/* Люди */}
          <div className="flex items-center gap-3 mt-6">
            <img src={people} className="h-8" />
            <p className="text-gray-400 text-sm">
              Over 100+ clients have worked with us
            </p>
          </div>
        </div>

        <div className="relative">
          <img src={robot} className="w-[400px] relative z-10" />
        </div>

      </div>
    </section>
  );
}