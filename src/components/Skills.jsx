import { Monitor, Layers, Database, Wrench } from "lucide-react"
import SkillCard from "./SkillCard"

function Skills() {

    const skillsData = [
        {
            title: "Frontend Development",
            icon: Monitor,
            skills: [
                "HTML5",
                "CSS3",
                "JavaScript",
                "React.js",
                "Next.js",
                "Tailwind CSS"
            ]
        },
        {
            title: "State Management & Data Fetching",
            icon: Layers,
            skills: [
                "Redux Toolkit",
                "TanStack Query",
                "React Hooks",
                "Context API"
            ]
        },
        {
            title: "Backend & Database",
            icon: Database,
            skills: [
                "PHP",
                "Node.js",
                "Express.js",
                "Strapi CMS",
                "MongoDB",
                "PostgreSQL"
            ]
        },
        {
            title: "Tools & Platforms",
            icon: Wrench,
            skills: [
                "Git",
                "GitHub",
                "VS Code",
                "Postman",
                "Vite",
                "Appwrite"
            ]
        }
    ]

    return (
        <section id="skills" className="px-6 py-24">
            <div className="mx-auto max-w-7xl">

                <div className="mb-12">
                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gray-500">
                        Technical Skills
                    </p>

                    <h2 className="text-4xl font-bold text-white md:text-5xl">
                        Technologies I work with
                    </h2>

                    <p className="mt-4 text-lg text-gray-400">
                        My technical toolkit for building modern web applications.
                    </p>
                </div>

                {/* Skills Cards */}
                <div className="grid gap-6 md:grid-cols-2">
                    {skillsData.map((category) => (
                        <SkillCard
                            key={category.title}
                            title={category.title}
                            icon={category.icon}
                            skills={category.skills}
                        />
                    ))}
                </div>

            </div>

        </section>
    )
}

export default Skills