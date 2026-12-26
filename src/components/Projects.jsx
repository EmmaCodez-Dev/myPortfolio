import {useState} from 'react'
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion'
import {ArrowUpRight, ChevronLeft, ChevronRight, Code} from 'lucide-react'
import {site} from '../data/site'
import useBreakpoint from '../hooks/useBreakpoint'

const EASE = [0.22, 1, 0.36, 1]

//
const PAGE_VARIANTS = {
    enter: (dir) => ({opacity: 0, x: dir * 48}),
    center: {opacity: 1, x: 0},
    exit: (dir) => ({opacity: 0, x: dir * -48}),
}

const pad = (n) => String(n).padStart(2, '0')

const hostOf = (url) => {
    try {
        return new URL(url).host
    } catch {
        return url
    }
}

// Preview of the site inside a browser frame
const Preview = ({project, compact, fill, className = ''}) => {
    return (
        <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor="Visit"
            data-cursor-bg={project.cursorBg}
            data-cursor-color={project.cursorColor}
            aria-label={`Open ${project.title} in a new tab`}
            className={`group overflow-hidden border border-line bg-ink ${
                fill ? 'flex flex-col lg:flex-1' : 'block'
            } ${compact ? 'rounded-xl' : 'rounded-2xl'} ${className}`}
        >
            {/* Browser bar */}
            <div
                className={`flex items-center border-b border-line ${
                    compact ? 'gap-2 px-3 py-2' : 'gap-3 px-4 py-3'
                }`}
            >
                <span className={`flex ${compact ? 'gap-1' : 'gap-1.5'}`}>
                    {[0, 1, 2].map((dot) => (
                        <span
                            key={dot}
                            className={`rounded-full bg-line ${compact ? 'h-2 w-2' : 'h-2.5 w-2.5'}`}
                        />
                    ))}
                </span>
                <span
                    className={`min-w-0 flex-1 truncate rounded-full bg-surface text-mute ${
                        compact ? 'px-2.5 py-0.5 text-[11px]' : 'px-3 py-1 text-xs'
                    }`}
                >
                    {hostOf(project.liveUrl)}
                </span>
            </div>

            {/* Screenshot */}
            <div
                className={`relative aspect-[16/10] overflow-hidden ${
                    fill ? 'lg:aspect-auto lg:min-h-52 lg:flex-1' : ''
                }`}
            >
                <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
            </div>
        </a>
    )
}

const Tags = ({tags, compact}) => {
    return (
        <ul className={`flex flex-wrap ${compact ? 'mt-3 gap-1.5' : 'mt-5 gap-2'}`}>
            {tags.map((tag) => (
                <li
                    key={tag}
                    className={`rounded-full border border-line text-paper ${
                        compact ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm'
                    }`}
                >
                    {tag}
                </li>
            ))}
        </ul>
    )
}

const Buttons = ({project, compact}) => {
    const size = compact ? 'gap-1.5 px-4 py-2 text-sm' : 'gap-2 px-6 py-3'
    const icon = compact ? 16 : 18

    return (
        <div className={`flex flex-wrap ${compact ? 'mt-auto gap-2 pt-5' : 'mt-7 gap-3'}`}>
            <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center rounded-full bg-accent font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5 ${size}`}
            >
                Live site
                <ArrowUpRight size={icon}/>
            </a>
            {project.codeUrl && (
                <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center rounded-full border border-line font-semibold text-paper transition-colors duration-300 hover:border-accent/60 hover:text-accent ${size}`}
                >
                    <Code size={icon}/>
                    Source code
                </a>
            )}
        </div>
    )
}


const FeaturedCard = ({project, number}) => {
    return (
        <motion.article
            initial={{opacity: 0, y: 32}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '0px 0px -12% 0px'}}
            transition={{duration: 0.7, ease: EASE}}
            className="grid items-center gap-6 rounded-3xl border border-line bg-surface/60 p-4 sm:p-6 lg:col-span-12 lg:grid-cols-2 lg:gap-12 lg:p-8"
        >
            {/* Left Section*/}
            <Preview project={project}/>

            {/* Right Section */}
            <div>
                <p className="text-sm font-medium tabular-nums text-accent">{number}</p>
                <h3 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                    {project.title}
                </h3>
                <p className="mt-4 max-w-md leading-relaxed text-mute">{project.blurb}</p>
                <Tags tags={project.tags}/>
                <Buttons project={project}/>
            </div>
        </motion.article>
    )
}


const SmallCard = ({project, number, tall, big}) => {

    const entrance = big
        ? {
            initial: {opacity: 0, y: 24},
            whileInView: {opacity: 1, y: 0},
            viewport: {once: true, margin: '0px 0px -12% 0px'},
            transition: {duration: 0.6, ease: EASE},
        }
        : {}

    const shape = big
        ? 'lg:col-span-5'
        : tall
            ? 'flex-1'
            : 'lg:flex-1 lg:flex-row lg:items-center lg:gap-4'

    return (
        <motion.article
            {...entrance}
            className={`flex flex-col rounded-2xl border border-line bg-surface/60 p-3 sm:p-4 ${shape}`}
        >
            {/* Preview Section */}
            <Preview
                project={project}
                compact
                fill={tall}
                className={tall ? '' : 'lg:w-[44%] lg:shrink-0'}
            />

            {/* Details Section */}
            <div className={`flex min-w-0 flex-col px-1 pt-4 pb-1 ${tall ? '' : 'flex-1 lg:pt-1'}`}>
                <p className="text-xs font-medium tabular-nums text-accent">{number}</p>
                <h3 className="mt-1 font-display text-xl font-bold tracking-tight">{project.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-mute">{project.blurb}</p>
                <Tags tags={project.tags} compact/>
                <Buttons project={project} compact/>
            </div>
        </motion.article>
    )
}


const ArrowButton = ({label, onClick, disabled, children}) => {
    return (
        <button
            type="button"
            aria-label={label}
            onClick={onClick}
            disabled={disabled}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-paper transition-colors duration-300 enabled:hover:border-accent/60 enabled:hover:text-accent disabled:cursor-not-allowed disabled:opacity-35"
        >
            {children}
        </button>
    )
}

const Carousel = ({items, total}) => {
    const reduce = useReducedMotion()
    const pageSize = useBreakpoint() >= 3 ? 2 : 1
    const pages = Math.ceil(items.length / pageSize)

    const [[page, dir], setPage] = useState([0, 1])
    const current = Math.min(page, pages - 1)
    const visible = items.slice(current * pageSize, current * pageSize + pageSize)

    const go = (step) => {
        setPage(([prev]) => {
            const next = Math.min(Math.max(Math.min(prev, pages - 1) + step, 0), pages - 1)
            return [next, step]
        })
    }

    const partial = visible.length < pageSize

    const first = visible[0].number
    const last = visible[visible.length - 1].number

    return (
        <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '0px 0px -12% 0px'}}
            transition={{duration: 0.6, delay: 0.1, ease: EASE}}
            className="flex flex-col lg:col-span-7"
        >
            {/* Cards Section */}
            <div className="flex flex-1 flex-col overflow-hidden">
                <AnimatePresence mode="wait" initial={false} custom={dir}>
                    <motion.div
                        key={current}
                        custom={dir}
                        variants={PAGE_VARIANTS}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{duration: reduce ? 0 : 0.35, ease: EASE}}
                        className="relative flex flex-1 flex-col gap-5"
                    >
                        {partial ? (
                            <>
                                {/*copy of a full page*/}
                                <div aria-hidden className="invisible flex flex-1 flex-col gap-5">
                                    {items.slice(0, pageSize).map((item) => (
                                        <SmallCard
                                            key={item.number}
                                            project={item.project}
                                            number={item.number}
                                        />
                                    ))}
                                </div>

                                {/* */}
                                <div className="absolute inset-0 flex flex-col">
                                    <SmallCard
                                        project={visible[0].project}
                                        number={visible[0].number}
                                        tall
                                    />
                                </div>
                            </>
                        ) : (
                            visible.map((item) => (
                                <SmallCard key={item.number} project={item.project} number={item.number}/>
                            ))
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Controls Section */}
            {pages > 1 && (
                <div className="mt-4 flex items-center justify-between">
                    <p aria-live="polite" className="text-sm tabular-nums text-mute">
                        {first === last ? first : `${first} – ${last}`} / {pad(total)}
                    </p>
                    <div className="flex gap-2">
                        <ArrowButton
                            label="Previous projects"
                            onClick={() => go(-1)}
                            disabled={current === 0}
                        >
                            <ChevronLeft size={18}/>
                        </ArrowButton>
                        <ArrowButton
                            label="Next projects"
                            onClick={() => go(1)}
                            disabled={current === pages - 1}
                        >
                            <ChevronRight size={18}/>
                        </ArrowButton>
                    </div>
                </div>
            )}
        </motion.div>
    )
}

const Projects = () => {
    const projects = site.projects
    const wide = useBreakpoint() >= 3
    if (!projects.length) return null


    const bigIndex = Math.max(
        projects.findIndex((project) => project.featured),
        0,
    )
    const big = {project: projects[bigIndex], number: pad(bigIndex + 1)}
    const all = projects.map((project, i) => ({project, number: pad(i + 1)}))
    const rest = all.filter((_, i) => i !== bigIndex)

    return (
        <section id="projects" className="relative border-t border-line py-16 sm:py-24 lg:py-32">
            <div className="mx-auto max-w-6xl px-5 sm:px-6 2xl:max-w-7xl">
                {/* Heading Section */}
                <div className="max-w-2xl">
                    <h2 className="relative inline-block pb-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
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
                    <p className="mt-5 leading-relaxed text-mute">
                        Things I have built and put online. Tap a preview to open the live site.
                    </p>
                </div>

                {/* Projects Section */}
                <div className="mt-8 grid gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-12">
                    {rest.length === 0 ? (
                        <FeaturedCard project={big.project} number={big.number}/>
                    ) : !wide ? (
                        <Carousel items={all} total={projects.length}/>
                    ) : (
                        <>
                            {/* Left Section */}
                            <SmallCard project={big.project} number={big.number} tall big/>

                            {/* Right Section*/}
                            <Carousel items={rest} total={projects.length}/>
                        </>
                    )}
                </div>
            </div>
        </section>
    )
}


export default Projects