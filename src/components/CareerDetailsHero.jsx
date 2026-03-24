import bg from "../assets/webdesigner-bg.png";

export default function CareerDetailsHero() {
  return (
    <section
  className="relative h-[300px] flex items-center justify-center text-white"
  style={{
    backgroundImage: `url(${bg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>


  <div className="absolute inset-0 bg-black/60"></div>


  <div className="relative z-10 text-center">
    <h1 className="text-4xl font-semibold mb-4">
      WEB DESIGNER
    </h1>

    <button className="bg-blue-600 px-6 py-2 rounded-lg">
      Apply Now
    </button>
  </div>

</section>
  );
}