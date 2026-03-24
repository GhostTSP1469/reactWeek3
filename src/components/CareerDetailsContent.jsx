export default function CareerDetailsContent() {
  return (
    <section className="bg-black text-white px-6 py-16">

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">

      
        <div className="md:col-span-2 bg-[#111] p-6 rounded-2xl">

          <h3 className="mb-4 font-semibold">ABOUT THIS POSITION</h3>

          <p className="text-gray-400 mb-6 text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit...
          </p>

          <h3 className="mt-6 mb-3 font-semibold">RESPONSIBILITIES</h3>
          <ul className="text-gray-400 text-sm space-y-2 mb-6">
            <li>• Lorem ipsum dolor sit amet</li>
            <li>• Consectetur adipiscing elit</li>
            <li>• Sed do eiusmod tempor</li>
          </ul>

          <h3 className="mt-6 mb-3 font-semibold">REQUIREMENTS</h3>
          <ul className="text-gray-400 text-sm space-y-2 mb-6">
            <li>• 3+ years experience</li>
            <li>• Strong UI/UX skills</li>
            <li>• Team collaboration</li>
          </ul>

          <h3 className="mt-6 mb-3 font-semibold">BENEFITS</h3>
          <p className="text-gray-400 text-sm">
            Competitive salary, remote work, flexible hours.
          </p>

        </div>

       
        <div className="bg-[#111] p-6 rounded-2xl h-fit">

          <h3 className="mb-4 font-semibold">WEB DESIGNER</h3>

          <div className="space-y-3 text-gray-400 text-sm mb-6">
            <p>Salary • $45,000 - $60,000</p>
            <p>Experience • 1+ year</p>
            <p>Deadline • 30/09/2025</p>
          </div>

          <h4 className="mb-2 font-semibold">SKILLS</h4>
          <p className="text-gray-400 text-sm mb-6">
            Proficiency in Adobe Creative Suite, UI/UX principles.
          </p>

          <button className="w-full bg-blue-600 py-3 rounded-lg">
            Apply Now
          </button>

        </div>

      </div>

    </section>
  );
}