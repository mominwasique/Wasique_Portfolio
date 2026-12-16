import { useState } from "react"

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    return (
        <nav className="relative w-full border-b border-white/10 bg-gray-950">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

                {/* Logo */}
                <div className="text-2xl font-bold text-white">
                    WASIQ
                </div>

                {/* Navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    <a href="#" className="text-gray-300 transition hover:text-white">
                        Home
                    </a>

                    <a href="#about" className="text-gray-300 transition hover:text-white">
                        About
                    </a>

                    <a href="#skills" className="text-gray-300 transition hover:text-white">
                        Skills
                    </a>

                    <a href="#projects" className="text-gray-300 transition hover:text-white">
                        Projects
                    </a>

                    <a href="#contact" className="text-gray-300 transition hover:text-white">
                        Contact
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="text-2xl text-white md:hidden"
                >
                    {isMenuOpen ? "✕" : "☰"}
                </button>

                {isMenuOpen && (
                    <div className="absolute left-0 top-full w-full border-t border-white/10 bg-gray-950 px-6 py-6 md:hidden">
                        <div className="flex flex-col gap-5">

                            <a href="#" className="text-gray-300 hover:text-white">
                                Home
                            </a>

                            <a href="#about" className="text-gray-300 hover:text-white">
                                About
                            </a>

                            <a href="#skills" className="text-gray-300 hover:text-white">
                                Skills
                            </a>

                            <a href="#projects" className="text-gray-300 hover:text-white">
                                Projects
                            </a>

                            <a href="#contact" className="text-gray-300 hover:text-white">
                                Contact
                            </a>

                            <button className="w-full rounded-lg bg-white px-5 py-2.5 font-medium text-gray-950">
                                Resume
                            </button>

                        </div>
                    </div>
                )}

                {/* Resume Button */}
                <button className="hidden rounded-lg bg-white px-5 py-2.5 font-medium text-gray-950 transition hover:bg-gray-200 md:block">
                    Resume
                </button>

            </div>
        </nav>
    )
}

export default Navbar