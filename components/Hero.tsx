'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, MapPin, Download, ArrowDown } from 'lucide-react'
import Image from 'next/image'

const techStack = ['React.js', 'Next.js', 'TypeScript', 'Laravel']

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950"
        >
            {/* Animated blobs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="animate-blob animation-delay-0 absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary-400/20 dark:bg-primary-500/10 blur-3xl" />
                <div className="animate-blob animation-delay-2000 absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-accent-400/20 dark:bg-accent-500/10 blur-3xl" />
                <div className="animate-blob animation-delay-4000 absolute top-1/2 left-1/2 w-[300px] h-[300px] rounded-full bg-blue-400/10 dark:bg-blue-500/10 blur-3xl" />
            </div>

            {/* Grid pattern overlay */}
            <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]"
                style={{
                    backgroundImage: `radial-gradient(circle at 1px 1px, rgb(100 116 139) 1px, transparent 0)`,
                    backgroundSize: '40px 40px'
                }}
            />

            <div className="section-container relative z-10 py-20 pt-28">
                <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Left: Text Content */}
                    <div className="flex-1 text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 border border-primary-200 dark:border-primary-700/50 text-primary-600 dark:text-primary-400 text-sm font-medium mb-6">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
                                </span>
                                Available for opportunities
                            </div>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-tight mb-3"
                        >
                            Hi, I&apos;m{' '}
                            <span className="gradient-text">Shakibur</span>
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-2xl sm:text-3xl font-semibold text-slate-600 dark:text-slate-300 mb-4"
                        >
                            Software Engineer
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="text-slate-500 dark:text-slate-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-4 leading-relaxed"
                        >
                            Building scalable, high-performance web applications with clean architecture
                            and modern UI engineering. Passionate about solving real-world business problems through technology.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="flex items-center justify-center lg:justify-start gap-2 text-slate-400 dark:text-slate-500 text-sm mb-8"
                        >
                            <MapPin size={14} />
                            <span>Dhaka, Bangladesh · 3+ Years Experience</span>
                        </motion.div>

                        {/* Tech stack badges */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className="flex flex-wrap gap-2 justify-center lg:justify-start mb-8"
                        >
                            {techStack.map((tech, i) => (
                                <span
                                    key={tech}
                                    className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                                >
                                    {tech}
                                </span>
                            ))}
                        </motion.div>

                        {/* CTAs */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            className="flex flex-col sm:flex-row flex-wrap gap-3 justify-center lg:justify-start mb-8"
                        >
                            <a
                                href="#projects"
                                onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }}
                                className="group px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-glow transition-all duration-300 text-sm text-center"
                            >
                                View My Work
                                <span className="ml-2 group-hover:translate-x-1 inline-block transition-transform">→</span>
                            </a>
                            <a
                                href="/MdShakiburRahmanResume.pdf"
                                download
                                className="group px-6 py-3 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 font-semibold rounded-xl shadow-md hover:shadow-xl transition-all duration-300 text-sm text-center flex items-center justify-center gap-2"
                            >
                                <Download size={18} className="text-primary-500 group-hover:animate-bounce" />
                                Download Resume
                            </a>
                            <a
                                href="#contact"
                                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                                className="px-6 py-3 border-2 border-primary-500/50 text-primary-600 dark:text-primary-400 font-semibold rounded-xl hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:border-primary-500 transition-all duration-300 text-sm text-center"
                            >
                                Contact Me
                            </a>
                        </motion.div>

                        {/* Social links */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.7 }}
                            className="flex gap-3 justify-center lg:justify-start"
                        >
                            {[
                                { href: 'https://github.com/shakib-007', icon: Github, label: 'GitHub' },
                                { href: 'https://www.linkedin.com/in/shakib007/', icon: Linkedin, label: 'LinkedIn' },
                                { href: 'mailto:shakibur.rahman.fahim@gmail.com', icon: Mail, label: 'Email' },
                            ].map(({ href, icon: Icon, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target={href.startsWith('http') ? '_blank' : undefined}
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="group p-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-primary-50 dark:hover:bg-primary-900/30 border border-slate-200 dark:border-slate-700 hover:border-primary-400 dark:hover:border-primary-600 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-200"
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right: Photo */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="flex-shrink-0 flex justify-center"
                    >
                        <div className="relative">
                            {/* Rotating ring */}
                            <div className="absolute inset-0 rounded-full animate-spin-slow">
                                <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary-400/30 dark:border-primary-500/30" />
                            </div>
                            {/* Glow effect */}
                            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-primary-400/30 to-accent-400/30 blur-xl" />
                            {/* Photo container */}
                            <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl animate-float">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-indigo-800 flex items-center justify-center">
                                    {/* Fallback gradient with initials if photo not found */}
                                    <span className="text-white text-5xl font-bold select-none">SR</span>
                                </div>
                                <Image
                                    src="/profile.png"
                                    alt="MD. Shakibur Rahman"
                                    fill
                                    className="object-cover object-top"
                                    priority
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).style.display = 'none'
                                    }}
                                />
                            </div>
                            {/* Floating badge: Experience */}
                            <div className="absolute -bottom-2 -left-4 glass dark:bg-slate-800/80 bg-white/90 rounded-2xl px-4 py-2 shadow-lg border border-slate-200 dark:border-slate-700">
                                <p className="text-xs text-slate-500 dark:text-slate-400">Experience</p>
                                <p className="text-lg font-bold gradient-text">3+ Years</p>
                            </div>
                            {/* Floating badge: Projects */}
                            <div className="absolute -top-2 -right-4 glass dark:bg-slate-800/80 bg-white/90 rounded-2xl px-4 py-2 shadow-lg border border-slate-200 dark:border-slate-700">
                                <p className="text-xs text-slate-500 dark:text-slate-400">Projects</p>
                                <p className="text-lg font-bold gradient-text">10+</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 0.5 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 dark:text-slate-600"
                >
                    <span className="text-xs font-medium">Scroll Down</span>
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                        <ArrowDown size={16} />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
