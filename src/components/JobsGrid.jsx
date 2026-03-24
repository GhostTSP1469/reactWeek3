import design from "../assets/design.png";
import mobile from "../assets/mobile.png";
import marketing from "../assets/marketing.png";
import manager from "../assets/manager.png";

const jobs = [
  {
    title: "WEB DESIGNER",
    icon: design,
    salary: "$45,000 - $60,000 per year",
    exp: "1+ year",
    deadline: "30/09/2025",
    desc: "Proficiency in Adobe Creative Suite (Photoshop, Illustrator, etc.), strong understanding of UI/UX design principles, responsive design expertise.",
  },
  {
    title: "MOBILE APP DEVELOPER",
    icon: mobile,
    salary: "$55,000 - $75,000 per year",
    exp: "2+ years",
    deadline: "15/10/2025",
    desc: "Proficiency in iOS or Android development (Swift, Kotlin), knowledge of mobile app design patterns, experience with mobile testing and debugging.",
  },
  {
    title: "DIGITAL MARKETING SPECIALIST",
    icon: marketing,
    salary: "$50,000 - $65,000 per year",
    exp: "3+ years",
    deadline: "20/11/2025",
    desc: "Proficiency in SEO, SEM, and social media marketing, experience with analytics tools (Google Analytics, etc.), content marketing expertise.",
  },
  {
    title: "PROJECT MANAGER",
    icon: manager,
    salary: "$60,000 - $80,000 per year",
    exp: "5+ years",
    deadline: "05/12/2025",
    desc: "Strong organizational and communication skills, ability to manage project timelines and resources, experience in Agile project management methodologies.",
  },
];

export default function JobsGrid() {
  return (
    <section className="bg-black text-white px-6 py-16">

      <h2 className="text-center text-2xl mb-12 font-semibold">
        Open Positions
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

        {jobs.map((job, i) => (
          <div
            key={i}
            className="bg-[#111] rounded-3xl p-8"
          >

            <div className="flex items-center gap-4 mb-6">
              <div className="bg-[#1a1a1a] p-3 rounded-xl">
                <img src={job.icon} className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold">
                {job.title}
              </h3>
            </div>

        
            <div className="mb-4">
              <span className="bg-[#1a1a1a] px-4 py-2 rounded-full text-sm text-gray-300">
                Salary • {job.salary}
              </span>
            </div>

          
            <div className="flex gap-4 mb-6 flex-wrap">
              <span className="bg-[#1a1a1a] px-4 py-2 rounded-full text-sm text-gray-300">
                Experience • {job.exp}
              </span>
              <span className="bg-[#1a1a1a] px-4 py-2 rounded-full text-sm text-gray-300">
                Deadline • {job.deadline}
              </span>
            </div>

           
            <h4 className="mb-2 font-semibold">SKILLS</h4>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              {job.desc}
            </p>

         
            <button className="w-full bg-blue-600 py-3 rounded-lg hover:bg-blue-500 transition">
              Apply Now
            </button>

          </div>
        ))}

      </div>
    </section>
  );
}