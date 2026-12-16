function About() {
  const aboutInfo = [
  {
    label: "Experience",
    value: "1+ Year"
  },
  {
    label: "Education",
    value: "BCA (2023)"
  },
  {
    label: "Specialization",
    value: "Frontend Development"
  },
  {
    label: "Location",
    value: "Mumbai, India"
  }
]
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gray-500">
            About Me
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            A little about me
          </h2>
        </div>

        {/* About Content */}
        <div className="grid gap-12 lg:grid-cols-2">

          <div>
  <p className="text-lg leading-8 text-gray-400">
    I'm a Frontend Developer with over a year of professional
    experience in building responsive and user-friendly web
    applications using React.js, JavaScript, and PHP.
  </p>

  <p className="mt-6 text-lg leading-8 text-gray-400">
    I hold a Bachelor's degree in Computer Applications (BCA)
    from Tilak Maharashtra Vidyapeeth University, Pune.
    I enjoy building reusable components, integrating APIs,
    and creating clean, functional user interfaces.
  </p>

  <p className="mt-6 text-lg leading-8 text-gray-400">
    I'm passionate about modern web technologies and
    continuously improving my skills to build scalable
    and high-quality web applications.
  </p>
</div>

          {/* Quick Info */}
          <div className="grid gap-4 sm:grid-cols-2">

  {aboutInfo.map((item) => (
    <div
      key={item.label}
      className="rounded-xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
    >
      <p className="text-sm text-gray-400">
        {item.label}
      </p>

      <p className="mt-2 text-xl font-semibold text-white">
        {item.value}
      </p>
    </div>
  ))}

</div>

        </div>
      </div>
    </section>
  )
}

export default About