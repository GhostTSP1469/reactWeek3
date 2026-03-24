import chart from "../assets/chart.png";
import robob from "../assets/robob.png";
import database from "../assets/database.png";
import servicesDots from "../assets/services-dots.png";

export default function ServicesSection() {
  return (
    <section className="relative bg-black text-white py-20 overflow-hidden">

  
      <img
        src={servicesDots}
        className="absolute left-0 top-0 opacity-20 z-0"
      />

      <img
        src={servicesDots}
        className="absolute right-0 bottom-0 opacity-20 z-0 rotate-180"
      />

    
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">

    
        <h2 className="text-3xl font-semibold mb-12">
          Our Ultimate Set of Services for Your <br />
          Ideas Implementation
        </h2>

      
        <div className="grid md:grid-cols-3 gap-8">

          
          <div className="bg-[#111] rounded-2xl p-8 hover:scale-105 transition duration-300">
            <img src={chart} className="mx-auto mb-6 w-20" />
            <h3 className="text-lg font-semibold mb-2">
              Predictive Analytics
            </h3>
            <p className="text-gray-400 text-sm">
              Forecast trends and make data-driven decisions with our advanced ML models.
            </p>
          </div>

        
          <div className="bg-[#111] rounded-2xl p-8 hover:scale-105 transition duration-300">
            <img src={robob} className="mx-auto mb-6 w-20" />
            <h3 className="text-lg font-semibold mb-2">
              AI Consulting
            </h3>
            <p className="text-gray-400 text-sm">
              Expert guidance on implementing AI solutions for your business needs.
            </p>
          </div>

      
          <div className="bg-[#111] rounded-2xl p-8 hover:scale-105 transition duration-300">
            <img src={database} className="mx-auto mb-6 w-20" />
            <h3 className="text-lg font-semibold mb-2">
              Data Engineering
            </h3>
            <p className="text-gray-400 text-sm">
              Build robust data pipelines and infrastructure for ML operations.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}