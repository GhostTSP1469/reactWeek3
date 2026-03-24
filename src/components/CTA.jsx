import bg from "../assets/services-bg.png";

export default function CTA() {
  return (
    <section className="bg-black px-6 py-16">

      <div className="relative max-w-6xl mx-auto bg-[#111] rounded-[40px] overflow-hidden p-12 text-center">

        <img src={bg} className="absolute inset-0 w-full h-full opacity-20" />

        <div className="relative z-10">
          <h2 className="text-2xl mb-4">
            READY TO DISCUSS
          </h2>

          <p className="text-gray-400 mb-6">
            Your Product Needs With Catalyst Analytic Experts?
          </p>

          <button className="bg-blue-600 px-6 py-3 rounded-lg">
            Get In Touch
          </button>
        </div>

      </div>

    </section>
  );
}