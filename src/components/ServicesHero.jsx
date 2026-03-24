import bgPattern from "../assets/services-bg.png";
import gear from "../assets/gear.png";

export default function ServicesHero() {
  return (
    <section className="bg-black py-20 px-6 " >

      <div className="relative max-w-7xl mx-auto bg-[#111]  overflow-hidden px-12 py-16 rounded-4xl ">

     
        <img
          src={bgPattern}
          className="absolute inset-0 w-full h-full object-cover opacity-20 z-0"
        />

        <div className="relative z-10  flex items-center justify-between gap-10">

          <div className="max-w-xl">
            <h1 className="text-5xl font-semibold leading-tight">
              Our Comprehensive{" "}
              <span className="text-blue-500">
                Digital Solutions
              </span>
            </h1>

            <p className="text-gray-400 mt-6 text-sm leading-relaxed">
              At Catalyst Analytics, we offer a comprehensive suite of digital
              solutions designed to propel your business to new heights in the
              digital realm. With a team of skilled professionals, cutting-edge
              technologies, and a passion for innovation, we are committed to
              delivering exceptional results for every project we undertake.
              From captivating web design to seamless development, we cover
              every aspect of your online presence.
            </p>
          </div>

          
          <div className="relative flex justify-end w-full">
            <img
              src={gear}
              className="w-[420px] translate-x-10"
            />
          </div>

        </div>

      </div>

    </section>
  );
}