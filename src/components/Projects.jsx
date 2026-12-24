import {motion} from 'framer-motion'
import {ArrowUpRight, Code} from 'lucide-react'
import {site} from '../data/site'

const EASE = [0.22, 1, 0.36, 1]

const hostOf = (url) => {
    try {
        return new URL(url).host
    } catch {
        return url
    }
}

const ProjectCard = ({project, index}) => {
    return (
        <motion.article
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '0px 0px -12% 0px'}}
            transition={{duration: 0.6, delay: (index % 3) * 0.1, ease: EASE}}
            className="flex flex-col rounded-2xl border border-line bg-surface/60 p-3 sm:p-4"
        >
            {/* Preview Section*/}
            <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="Visit"
                aria-label={`Open ${project.title} in a new tab`}
                className="group block overflow-hidden rounded-xl border border-line bg-ink"
            >
                {/* Browser bar */}
                <div className="flex items-center gap-2 border-b border-line px-3 py-2">
                    <span className="flex gap-1">
                        <span className="h-2 w-2 rounded-full bg-line"/>
                        <span className="h-2 w-2 rounded-full bg-line"/>
                        <span className="h-2 w-2 rounded-full bg-line"/>
                    </span>
                    <span className="min-w-0 flex-1 truncate rounded-full bg-surface px-2.5 py-0.5 text-[11px] text-mute">
                        {hostOf(project.liveUrl)}
                    </span>
                </div>

                <div className="aspect-[16/10] overflow-hidden">
                    <img
                        src={project.image}
                        alt={project.alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                </div>
            </a>

            {/* Details Section */}
            <div className="flex flex-1 flex-col px-1 pt-4 pb-1">
                <h3 className="font-display text-xl font-bold tracking-tight">{project.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-mute">{project.blurb}</p>

                {/* Tags */}
                <ul className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                        <li
                            key={tag}
                            className="rounded-full border border-line px-2.5 py-0.5 text-xs text-paper"
                        >
                            {tag}
                        </li>
                    ))}
                </ul>

                {/* Buttons*/}
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5"
                    >
                        Live site
                        <ArrowUpRight size={16}/>
                    </a>
                    {project.codeUrl && (
                        <a
                            href={project.codeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-semibold text-paper transition-colors duration-300 hover:border-accent/60 hover:text-accent"
                        >
                            <Code size={16}/>
                            Source code
                        </a>
                    )}
                </div>
            </div>
        </motion.article>
    )
}

const Projects = () => {
    return (
        <section id="projects" className="relative border-t border-line py-16 sm:py-20 lg:py-28">
            <div className="mx-auto max-w-6xl px-5 sm:px-6 2xl:max-w-7xl">
                {/* Heading Section */}
                <div className="max-w-2xl">
                    <h2 className="relative inline-block pb-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                        Projects
                        <motion.span
                            aria-hidden
                            className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
                            initial={{scaleX: 0}}
                            whileInView={{scaleX: 1}}
                            viewport={{once: true, amount: 0.8}}
                            transition={{duration: 0.9, ease: EASE}}
                        />
                    </h2>
                    <p className="mt-5 text-sm leading-relaxed text-mute sm:text-base">
                        Things I have built and put online. Tap a preview to open the live site.
                    </p>
                </div>

                {/* Grid*/}
                <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
                    {site.projects.map((project, i) => (
                        <ProjectCard key={project.title} project={project} index={i}/>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects