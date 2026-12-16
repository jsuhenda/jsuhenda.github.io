import { FiArrowUpRight } from 'react-icons/fi'

type ProjectCardProps = {
    title: string
    description: string
    technologies: string[]
    link?: string
}

function ProjectCard({ title, description, technologies, link }: ProjectCardProps) {
    return (
        <a
            href={link}
            target={link ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="group block border border-neutral-800 rounded-xl p-6 hover:border-accent transition-colors duration-300"
        >

            <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-medium">
                    {title}
                </h3>

                <FiArrowUpRight className="text-muted shrink-0" />
            </div>

            <p className="text-muted text-sm leading-relaxed mt-4">
                {description}
            </p>

            <div className="flex flex-wrap gap-2 mt-6">
                {technologies.map((tech) => (
                    <span
                        key={tech}
                        className="bg-surface text-muted text-xs px-3 py-1 rounded-md"
                    >
                        {tech}
                    </span>
                ))}
            </div>
        </a>
    )
}

export default ProjectCard