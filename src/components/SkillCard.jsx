function SkillCard({ title, icon: Icon, skills }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:bg-white/10">

      {/* Category Icon */}
      <Icon className="mb-4 h-8 w-8 text-gray-300" />

      {/* Category Title */}
      <h3 className="mb-4 text-xl font-semibold text-white">
        {title}
      </h3>

      {/* Technologies */}
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-md bg-white/10 px-3 py-1.5 text-sm text-gray-300"
          >
            {skill}
          </span>
        ))}
      </div>

    </div>
  )
}

export default SkillCard