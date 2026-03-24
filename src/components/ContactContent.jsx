export default function ContactContent() {
  return (
    <section className="bg-black text-white px-6 py-16">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">

      
        <div className="bg-[#111] p-6 rounded-2xl">

          <h3 className="mb-6 font-semibold">Send Us a Message</h3>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <input className="bg-[#1a1a1a] p-3 rounded" placeholder="First Name" />
            <input className="bg-[#1a1a1a] p-3 rounded" placeholder="Last Name" />
          </div>

          <input className="w-full bg-[#1a1a1a] p-3 rounded mb-4" placeholder="Email" />
          <input className="w-full bg-[#1a1a1a] p-3 rounded mb-4" placeholder="Company" />
          <input className="w-full bg-[#1a1a1a] p-3 rounded mb-4" placeholder="Phone Number" />

          <textarea
            className="w-full bg-[#1a1a1a] p-3 rounded mb-4"
            placeholder="Message"
          />

          <button className="w-full bg-blue-600 py-3 rounded-lg">
            Send ✈
          </button>

        </div>

        <div className="flex flex-col gap-6">

        
          <div className="bg-[#111] p-6 rounded-2xl">

            <h3 className="mb-4 font-semibold">Contact Information</h3>

            <div className="space-y-4 text-gray-400 text-sm">
              <p>📧 contact@catalystanalytics.io</p>
              <p>📞 (469) 712-4672</p>
              <p>📍 5511 Parkcrest Dr, Austin, TX</p>
            </div>

          </div>

       
          <div className="bg-[#111] p-6 rounded-2xl">

            <h3 className="mb-3 font-semibold">Contact Information</h3>

            <p className="text-gray-400 text-sm mb-4">
              Want to discuss your project? Schedule a free consultation.
            </p>

            <button className="w-full bg-blue-600 py-3 rounded-lg">
              Book a Meeting
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}