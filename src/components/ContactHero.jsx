import bg from "../assets/services-bg.png";
import chat from "../assets/chat.png";

export default function ContactHero() {
  return (
    <section className="bg-black px-6 py-16">

      <div className="relative max-w-7xl mx-auto bg-[#111] rounded-[40px] overflow-hidden px-12 py-16">

        
        <img
          src={bg}
          className="absolute inset-0 w-full h-full opacity-20"
        />

      
        <div className="relative z-10 flex items-center justify-between">

          <div className="max-w-xl">
            <h1 className="text-4xl font-semibold text-white">
              Contact Us
            </h1>

            <p className="text-gray-400 mt-4 text-sm">
              Get in touch with our team to discuss how we can help transform your business.
              We’re here to help.
            </p>

            <button className="mt-6 bg-blue-600 px-6 py-3 rounded-lg">
              Get In Touch Now
            </button>
          </div>

         
          <img src={chat} className="w-[300px]" />
        </div>

      </div>

    </section>
  );
}