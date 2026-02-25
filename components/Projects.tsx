'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Github, Layers } from 'lucide-react'

const projects = [
    {
        title: 'Integrated e-Log Book System (BCPS)',
        description:
            'A comprehensive medical training management platform for Bangladesh College of Physicians and Surgeons. Enables digital logging of clinical procedures, supervisions, and training records for medical professionals.',
        tech: ['React.js', 'TypeScript', 'Laravel', 'PostgreSQL', 'Redux', 'Docker'],
        liveUrl: 'https://eportal.bcps.edu.bd/',
        githubUrl: null,
        color: 'from-blue-500 to-indigo-600',
        lightColor: 'bg-blue-50 dark:bg-blue-900/10',
        borderColor: 'border-blue-200 dark:border-blue-800/40',
        tag: 'Healthcare · Enterprise',
    },
    {
        title: 'Smartphone Depot POS System',
        description:
            'Full-featured point-of-sale and inventory management system for an electronics retail chain. Includes sales tracking, stock management, invoicing, and reporting dashboards.',
        tech: ['React.js', 'Laravel', 'MySQL', 'Redux'],
        liveUrl: null,
        githubUrl: null,
        color: 'from-emerald-500 to-teal-600',
        lightColor: 'bg-emerald-50 dark:bg-emerald-900/10',
        borderColor: 'border-emerald-200 dark:border-emerald-800/40',
        tag: 'Retail · POS System',
    },
    {
        title: 'Bangladesh Navy Official Website',
        description:
            'Responsive, modern official website for a government organization. Built with server-side rendering for performance and SEO. Features news, announcements, service listings, and media gallery.',
        tech: ['Next.js', 'React.js', 'Tailwind CSS'],
        liveUrl: null,
        githubUrl: null,
        color: 'from-purple-500 to-pink-600',
        lightColor: 'bg-purple-50 dark:bg-purple-900/10',
        borderColor: 'border-purple-200 dark:border-purple-800/40',
        tag: 'Government · Official',
    },
]

export default function Projects() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-950">
            <div className="section-container" ref={ref}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-primary-500 font-mono text-sm font-semibold tracking-widest uppercase">What I built</span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <div className="mt-4 w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mx-auto" />
                    <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-sm">
                        Real-world applications I&apos;ve built for organizations across healthcare, retail, and government sectors.
                    </p>
                </motion.div>

                {/* Project Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, i) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 40 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.1 + i * 0.15 }}
                            className={`group project-card flex flex-col rounded-2xl overflow-hidden border ${project.borderColor} ${project.lightColor} hover:shadow-2xl hover:shadow-primary-500/10`}
                        >
                            {/* Card header gradient */}
                            <div className={`relative h-40 bg-gradient-to-br ${project.color} p-6 flex items-end`}>
                                {/* Grid pattern */}
                                <div className="absolute inset-0 opacity-10"
                                    style={{
                                        backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                                        backgroundSize: '24px 24px',
                                    }}
                                />
                                <div className="relative z-10">
                                    <span className="inline-block px-2.5 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium text-white mb-2">
                                        {project.tag}
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <Layers size={18} className="text-white/80" />
                                        <h3 className="text-white font-bold text-base leading-tight line-clamp-2">{project.title}</h3>
                                    </div>
                                </div>
                            </div>

                            {/* Card body */}
                            <div className="flex flex-col flex-1 p-6">
                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4 flex-1">
                                    {project.description}
                                </p>

                                {/* Tech stack */}
                                <div className="flex flex-wrap gap-1.5 mb-6">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="px-2.5 py-1 text-xs font-medium rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                {/* Action buttons */}
                                <div className="flex gap-3">
                                    {project.liveUrl ? (
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r ${project.color} text-white hover:opacity-90 transition-all duration-200 shadow-md`}
                                        >
                                            <ExternalLink size={14} />
                                            Live Demo
                                        </a>
                                    ) : (
                                        <div className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed border border-slate-200 dark:border-slate-700">
                                            Private Project
                                        </div>
                                    )}
                                    {project.githubUrl && (
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-primary-500 hover:border-primary-400 transition-all duration-200"
                                        >
                                            <Github size={16} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* GitHub CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="text-center mt-12"
                >
                    <a
                        href="https://github.com/shakib-007"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-semibold hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-all duration-200 hover:shadow-md text-sm"
                    >
                        <Github size={16} />
                        View All Projects on GitHub
                    </a>
                </motion.div>
            </div>
        </section>
    )
}
