export default function ApplyForm() {
  return (
    <section className="bg-black px-6 py-16 text-white">

      <div className="max-w-3xl mx-auto bg-[#111] p-6 rounded-2xl">

        <h3 className="mb-6 font-semibold">Apply Now</h3>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <input className="bg-[#1a1a1a] p-3 rounded" placeholder="First Name" />
          <input className="bg-[#1a1a1a] p-3 rounded" placeholder="Last Name" />
        </div>

        <input className="w-full bg-[#1a1a1a] p-3 rounded mb-4" placeholder="Email" />
        <input className="w-full bg-[#1a1a1a] p-3 rounded mb-4" placeholder="Phone" />

        <textarea
          className="w-full bg-[#1a1a1a] p-3 rounded mb-4"
          placeholder="Application Submission"
        />

        <button className="w-full bg-blue-600 py-3 rounded-lg">
          Submit Application
        </button>

      </div>

    </section>
  );
}