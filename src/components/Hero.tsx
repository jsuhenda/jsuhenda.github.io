import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiMail } from 'react-icons/fi'

function Hero() {
    return (
        <section
            id="home"
            className="max-w-6xl mx-auto px-8 py-32"
        >
            <p className="text-accent text-xs tracking-widest uppercase">
                Hey, I'm
            </p>

            <h1 className="text-5xl md:text-8xl font-bold tracking-tight mt-6">
                Jensen Suhenda.
            </h1>

            <h2 className="text-xl md:text-2xl font-medium text-accent mt-6">
                Aspiring Data & Financial Analyst.
            </h2>

            <p className="text-muted text-lg leading-relaxed mt-4 max-w-xl">
                Passionate about identifying patterns and translating raw data 
                into valuable business decisions
                at the intersection of finance and technology.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">
                <a
                    href="#work"
                    className="bg-accent text-background px-5 py-3 rounded-md text-sm font-medium hover:opacity-80 transition-opacity"
                >
                    Explore my work ↗
                </a>

                <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-neutral-700 px-5 py-3 rounded-md text-sm hover:border-accent transition-colors"
                >
                    Resume ↗
                </a>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-6 mt-8 text-muted text-2xl">
                <a
                    href="https://github.com/jsuhenda"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="hover:text-accent transition-colors"
                >
                    <FaGithub />
                </a>

                <a
                    href="https://www.linkedin.com/in/jensen-suhenda/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="hover:text-accent transition-colors"
                >
                    <FaLinkedin />
                </a>

                <a
                    href="mailto:jensensuhenda@gmail.com"
                    aria-label="Email"
                    className="hover:text-accent transition-colors"
                >
                    <FiMail />
                </a>
            </div>
        </section>
    )
}

export default Hero