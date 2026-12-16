function Hero() {
  return (
    <section className="min-h-[calc(100vh-80px)] px-6">
      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 lg:grid-cols-2">

        {/* Left Content */}
        <div className="max-w-3xl">
          <p className="mb-4 text-lg font-medium text-gray-400">
            Hi, I'm
          </p>

          <h1 className="text-5xl font-bold tracking-tight text-white md:text-7xl">
            YOUR NAME
          </h1>

          <h2 className="mt-4 text-2xl font-semibold text-gray-300 md:text-4xl">
            Frontend Developer | React.js
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            Frontend Developer with 1+ year of experience building
            responsive and user-friendly web applications using React.js,
            JavaScript and PHP.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-lg bg-white px-6 py-3 font-semibold text-gray-950 transition hover:bg-gray-200">
              View My Projects
            </button>

            <button className="rounded-lg border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
              Download Resume
            </button>
          </div>
        </div>

        {/* Right Visual */}
        <div className="flex justify-center lg:justify-end">
          <div className="flex h-72 w-72 items-center justify-center rounded-full border border-white/10 bg-white/5 md:h-96 md:w-96">
            <div className="text-center">
              <div className="text-7xl">{"</>"}</div>

              <p className="mt-4 text-lg font-medium text-gray-300">
                React Developer
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Building for the web
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero