import { useState } from "react";

const data = [
  {
    q: "What services does Catalyst Analytics provide?",
    a: "Catalyst Analytics offers a range of services including design, engineering, and project management. We specialize in user experience design, web development, mobile app development, custom software development, branding and identity, and more.",
  },
  {
    q: "Do you work with startups?",
    a: "Yes, we work with startups and help them build scalable and efficient digital products from scratch.",
  },
  {
    q: "How long does a project take?",
    a: "Project timelines vary depending on complexity, but most projects take between 2 to 12 weeks.",
  },
  {
    q: "Do you offer support after delivery?",
    a: "Yes, we provide ongoing support, maintenance, and updates after the project is completed.",
  },
  {
    q: "Can I request a custom solution?",
    a: "Absolutely, we specialize in building custom solutions tailored to your business needs.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState(0);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-3xl text-center mb-12 font-semibold">
          Frequently Asked Questions
        </h2>

        <div className="flex flex-col gap-6">

          {data.map((item, index) => (
            <div
              key={index}
              className="bg-[#111] rounded-2xl p-6 cursor-pointer transition"
              onClick={() => toggle(index)}
            >

           
              <div className="flex justify-between items-center">

                <div className="flex items-center gap-4">
                  <div className="bg-[#1a1a1a] px-3 py-2 rounded-md text-gray-400">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <p className="text-sm md:text-base">
                    {item.q}
                  </p>
                </div>

                <div className="text-xl text-blue-500">
                  {active === index ? "✕" : "+"}
                </div>

              </div>

          
              {active === index && (
                <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                  {item.a}
                </p>
              )}

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}