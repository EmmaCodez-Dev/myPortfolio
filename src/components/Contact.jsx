import {useState} from 'react'
import {motion} from 'framer-motion'
import {ArrowUpRight, Camera, Check, Code, Copy, Download, Mail, MessageCircle} from 'lucide-react'
import {site} from '../data/site'

const PHONE = '2347047057213'

const LINKS = [
    {label: 'Gmail', href: `mailto:${site.email}`, Icon: Mail},
    {label: 'WhatsApp', href: `https://wa.me/${PHONE}`, Icon: MessageCircle},
    {label: 'GitHub', href: 'https://github.com/emmacodez-dev', Icon: Code},
    {label: 'Instagram', href: 'https://instagram.com/emma._.void', Icon: Camera},
]

const pill = 'inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5'

const Contact =     () => {
    const [message, setMessage] = useState('')
    const [copied, setCopied] = useState(false)
    const text = encodeURIComponent(message.trim() || 'Hi Emmanuel, I saw your portfolio.')

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(site.email)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch {
            setCopied(false)
        }
    }

    return (
        <section id="contact" className="border-t border-line py-16 sm:py-24 lg:py-32">
            <motion.div
                initial={{opacity: 0, y: 28}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{duration: 0.7}}
                className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16 2xl:max-w-7xl"
            >
                <div>
                    <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
                        Let’s build something
                    </h2>
                    <p className="mt-4 max-w-md leading-relaxed text-mute">
                        Have a website or app in mind? Write it here, then send it the way you like.
                    </p>

                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={5}
                        aria-label="Your message"
                        placeholder="Hi Emmanuel, I need..."
                        className="mt-6 w-full resize-none rounded-2xl border border-line bg-surface/60 p-4 text-paper placeholder:text-mute focus:border-accent"
                    />

                    <div className="mt-4 flex flex-wrap gap-3">
                        <a href={`https://wa.me/${PHONE}?text=${text}`} target="_blank" rel="noreferrer" className={`${pill} bg-accent text-ink`}>
                            <MessageCircle size={16}/>
                            Send on WhatsApp
                        </a>
                        <a href={`mailto:${site.email}?subject=Project%20enquiry&body=${text}`} className={`${pill} border border-line text-paper`}>
                            <Mail size={16}/>
                            Send by email
                        </a>
                    </div>
                </div>

                <div>
                    <ul className="divide-y divide-line rounded-3xl border border-line bg-surface/60 px-5">
                        {LINKS.map(({label, href, Icon}) => (
                            <li key={label}>
                                <a href={href} target="_blank" rel="noreferrer" className="group flex items-center gap-4 py-5">
                                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-accent">
                                        <Icon size={18}/>
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block font-display text-lg font-bold">{label}</span>
                                        <span className="block truncate text-sm text-mute"></span>
                                    </span>
                                    <ArrowUpRight size={20} className="text-mute transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"/>
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-3">
                        <button type="button" onClick={copyEmail} className={`${pill} border border-line text-paper`}>
                            {copied ? <Check size={16}/> : <Copy size={16}/>}
                            {copied ? 'Email copied' : 'Copy email'}
                        </button>
                        <a href={site.cvUrl} download className={`${pill} border border-line text-paper`}>
                            <Download size={16}/>
                            Download CV
                        </a>
                    </div>
                </div>
            </motion.div>
        </section>
    )
}

export default Contact