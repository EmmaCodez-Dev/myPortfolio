import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, MapPin } from 'lucide-react'
import { site } from '../data/site'
import CardStack from './CardStack'

const About = () => {
    const photoRef = useRef(null)
    // Start the photo animation
    const inView = useInView(photoRef, { once: true, margin: '0px 0px -10% 0px' })

    return (
        <section id="about" className="relative overflow-x-clip py-20 sm:py-28 lg:py-36">
            <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-6 lg:grid-cols-[35%_1fr] lg:gap-16 2xl:max-w-7xl">
                {/* Left Section */}
                <div ref={photoRef} className="w-full">
                    <CardStack
                        images={site.aboutImages}
                        cycle
                        active={inView}
                        introStart={0.05}
                        introStep={0.1}
                        introDur={1.1}
                        className="flex w-full justify-center py-4 pr-10 md:pr-14 lg:py-6 lg:pr-[4.5rem]"
                        cardClass="w-[210px] min-[400px]:w-[240px] sm:w-[280px] md:w-[320px] lg:w-full"
                    />
                </div>

                {/* Right Section */}
                <div className="mx-auto w-full max-w-2xl lg:mx-0 lg:max-w-none">
                    {/* Heading */}
                    <h2 className="relative inline-block pb-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
                        About me
                        <motion.span
                            aria-hidden
                            className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.8 }}
                            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        />
                    </h2>

                    {/* About */}
                    <div className="mt-8 max-w-xl space-y-5 leading-relaxed text-mute">
                        {site.aboutParagraphs.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>

                    {/* Contact */}
                    <dl className="mt-10 max-w-xl space-y-5 border-t border-line pt-8">
                        <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-accent">
                <Mail size={18} />
              </span>
                            <div className="min-w-0">
                                <dt className="text-sm text-mute">Email</dt>
                                <dd>
                                    <a
                                        href={`mailto:${site.email}`}
                                        className="break-words text-paper transition-colors hover:text-accent"
                                    >
                                        {site.email}
                                    </a>
                                </dd>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-accent">
                <MapPin size={18} />
              </span>
                            <div>
                                <dt className="text-sm text-mute">Location</dt>
                                <dd className="text-paper">{site.location}</dd>
                            </div>
                        </div>
                    </dl>
                </div>
            </div>
        </section>
    )
}

export default About
