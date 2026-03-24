import ml from "../assets/ml.png";
import blockchain from "../assets/blockchain.png";
import trading from "../assets/trading.png";
import data from "../assets/data.png";
import analytics from "../assets/analytics.png";
import mlops from "../assets/mlops.png";

const services = [
  {
    title: "Machine Learning Solutions",
    img: ml,
    desc: "Custom ML models designed and optimized for your business challenges.",
    list: [
      "Deep learning model development",
      "Computer vision solutions",
      "Model optimization and scaling",
      "Neural network architecture design",
      "Natural language processing",
    ],
  },
  {
    title: "Blockchain Development",
    img: blockchain,
    desc: "End-to-end blockchain solutions from smart contracts to dApps.",
    list: [
      "Smart contract development",
      "Blockchain integration",
      "Token implementation",
      "DeFi protocol design",
      "Web3 development",
    ],
  },
  {
    title: "Algorithmic Trading",
    img: trading,
    desc: "Advanced trading systems leveraging ML for automation.",
    list: [
      "Trading strategy development",
      "Market analysis algorithms",
      "Performance optimization",
      "High-frequency trading",
      "Risk management systems",
    ],
  },
  {
    title: "Data Engineering",
    img: data,
    desc: "Robust data infrastructure and pipelines for scalable systems.",
    list: [
      "Data pipeline development",
      "Database optimization",
      "Data warehouse architecture",
      "Big data processing",
      "ETL workflow design",
    ],
  },
  {
    title: "Predictive Analytics",
    img: analytics,
    desc: "Transform data into actionable insights and forecasts.",
    list: [
      "Time series analysis",
      "Business intelligence",
      "Data visualization",
      "Predictive modeling",
      "Statistical analysis",
    ],
  },
  {
    title: "MLOps & Infrastructure",
    img: mlops,
    desc: "Enterprise-grade ML deployment and infrastructure.",
    list: [
      "CI/CD pipeline setup",
      "Performance monitoring",
      "DevOps integration",
      "Model deployment automation",
      "Infrastructure scaling",
    ],
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-black text-white py-20 px-6">

      
      <div className="text-center mb-14">
        <h2 className="text-3xl font-semibold">Our Services</h2>
        <p className="text-gray-400 text-sm mt-3 max-w-xl mx-auto">
          Comprehensive AI, blockchain, and analytics solutions powered by deep expertise in machine learning and data engineering
        </p>
      </div>

      
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

        {services.map((item, i) => (
          <div
            key={i}
            className="bg-[#111] rounded-3xl p-8 border border-transparent hover:border-blue-500 transition duration-300"
          >

            <img src={item.img} className="w-32 mb-6" />

           
            <h3 className="text-lg font-semibold mb-3">
              {item.title}
            </h3>

          
            <p className="text-gray-400 text-sm mb-4">
              {item.desc}
            </p>

          
            <ul className="text-gray-400 text-sm space-y-2 mb-6">
              {item.list.map((li, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-blue-500">•</span>
                  {li}
                </li>
              ))}
            </ul>

           
            <button className="flex items-center gap-3 border border-blue-500 rounded-full px-4 py-2 hover:bg-blue-500 transition">
              <span className="bg-blue-500 rounded-full w-6 h-6 flex items-center justify-center">
                →
              </span>
              Book a Call
            </button>

          </div>
        ))}

      </div>
    </section>
  );
}