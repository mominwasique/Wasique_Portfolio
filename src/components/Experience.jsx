import { Briefcase, Calendar, ChevronRight } from "lucide-react"

function Experience() {

  const experienceData = [
    {
      id: 1,
      role: "Frontend Developer",
      company: "Technoserve Software Solution",
      duration: "1 Year 1 Month",

      responsibilities: [
        "Developed responsive and user-friendly web interfaces.",
        "Built reusable React components.",
        "Worked with PHP and Filament.",
        "Contributed to real-world website development."
      ],

      technologies: [
        "React.js",
        "JavaScript",
        "PHP",
        "Filament",
        "HTML",
        "CSS"
      ]
    }
  ]

  return (
    <section id="experience" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gray-500">
            Work Experience
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            My professional journey
          </h2>

          <p className="mt-4 text-lg text-gray-400">
            My experience building real-world web applications.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Experience