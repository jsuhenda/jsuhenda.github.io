import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiMail, FiArrowUp } from 'react-icons/fi'

function Footer() {
    return (
        <footer className="max-w-6xl mx-auto px-8 py-12 border-t border-neutral-800">

            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-6">

                <div>
                    <a href="#home" className="text-2xl font-bold">
                        js<span className="text-accent">.</span>
                    </a>

                </div>

                {/* Social links */}
                <div className="flex items-center gap-6 text-muted text-xl">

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
                        href="https://www.linkedin.com/in/YOUR_USERNAME/"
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

            </div>

            <div className="border-t border-neutral-800 mt-8 pt-6 flex flex-col sm:flex-row justify-between gap-4 text-xs text-muted">

                <div className="space-y-1">
                    <p>
                        © {new Date().getFullYear()} Jensen Suhenda.
                    </p>
                </div>

                <button
                    onClick={() => window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    })}
                    className="flex items-center gap-2 hover:text-accent transition-colors cursor-pointer self-start"
                >
                    Back to top
                    <FiArrowUp />
                </button>

            </div>

        </footer>
    )
}

export default Footer