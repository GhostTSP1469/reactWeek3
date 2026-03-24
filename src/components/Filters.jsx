export default function Filters() {
  return (
    <div className="bg-black px-6 py-6">
      <div className="max-w-7xl mx-auto flex flex-wrap gap-4">

        {["Departments", "Experience", "Job Type", "Workplace Type"].map((f, i) => (
          <div key={i} className="bg-[#111] px-4 py-2 rounded-full text-gray-400 text-sm">
            {f} ▼
          </div>
        ))}

        <input
          placeholder="Search by keywords..."
          className="bg-[#111] px-4 py-2 rounded-full text-sm outline-none"
        />

      </div>
    </div>
  );
}