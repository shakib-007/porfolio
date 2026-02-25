'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, Calendar } from 'lucide-react'

const experiences = [
    {
        role: 'Software Engineer',
        company: 'eGeneration PLC',
        period: 'Jun 2025 – Present',
        type: 'Full-time',
        current: true,
        bullets: [
            'Build scalable frontend applications using React.js & Next.js',
            'Integrate REST APIs and optimize UI performance for high-traffic platforms',
            'Implement lazy loading and advanced performance improvements',
            'Work in Agile environment with cross-functional teams',
            'Maintain CI/CD pipelines using Jenkins',
        ],
        tech: ['React.js', 'Next.js', 'TypeScript', 'Jenkins', 'REST APIs'],
    },
    {
        role: 'Junior Software Engineer',
        company: 'eGeneration PLC',
        period: 'Dec 2022 – May 2025',
        type: 'Full-time',
        current: false,
        bullets: [
            'Developed responsive UI components using React.js & Next.js',
            'Handled API integration and dynamic data rendering',
            'Provided deployment support and ongoing maintenance',
        ],
        tech: ['React.js', 'Next.js', 'Redux', 'PostgreSQL'],
    },
    {
        role: 'Web Developer Intern',
        company: 'Geeksntechnology',
        period: 'Aug 2022 – Nov 2022',
        type: 'Internship',
        current: false,
        bullets: [
            'Built component-based React applications',
            'Learned best practices in frontend development',
            'Collaborated with senior developers on production projects',
        ],
        tech: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    },
]

export default function Experience() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section id="experience" className="py-24 bg-white dark:bg-slate-900">
            <div className="section-container" ref={ref}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-primary-500 font-mono text-sm font-semibold tracking-widest uppercase">My journey</span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2">
                        Work <span className="gradient-text">Experience</span>
                    </h2>
                    <div className="mt-4 w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mx-auto" />
                </motion.div>

                {/* Timeline */}
                <div className="relative max-w-3xl mx-auto">
                    {/* Vertical line */}
                    <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-primary-400/50 to-transparent hidden sm:block" />

                    {experiences.map((exp, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -30 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.15 * i }}
                            className="relative flex gap-6 mb-10 last:mb-0"
                        >
                            {/* Timeline dot */}
                            <div className="hidden sm:flex flex-shrink-0 w-12 items-start justify-center pt-1">
                                <div className={`relative z-10 w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ${exp.current
                                        ? 'bg-gradient-to-br from-primary-500 to-primary-600 shadow-glow'
                                        : 'bg-slate-200 dark:bg-slate-700'
                                    }`}>
                                    <Briefcase size={16} className={exp.current ? 'text-white' : 'text-slate-500 dark:text-slate-400'} />
                                </div>
                            </div>

                            {/* Card */}
                            <div className={`flex-1 rounded-2xl border p-6 transition-all duration-300 hover:shadow-xl ${exp.current
                                    ? 'bg-gradient-to-br from-primary-50 to-indigo-50 dark:from-primary-900/20 dark:to-indigo-900/20 border-primary-200 dark:border-primary-700/50 hover:shadow-primary-500/10'
                                    : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 hover:shadow-slate-500/10'
                                }`}>
                                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{exp.role}</h3>
                                        <p className="text-primary-600 dark:text-primary-400 font-semibold">{exp.company}</p>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-sm">
                                            <Calendar size={13} />
                                            <span>{exp.period}</span>
                                        </div>
                                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${exp.current
                                                ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300'
                                                : exp.type === 'Internship'
                                                    ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400'
                                                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                                            }`}>
                                            {exp.current ? '● Current' : exp.type}
                                        </span>
                                    </div>
                                </div>

                                <ul className="space-y-2 mb-4">
                                    {exp.bullets.map((bullet, bi) => (
                                        <li key={bi} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                                            <span className="text-primary-500 mt-1 flex-shrink-0">▸</span>
                                            {bullet}
                                        </li>
                                    ))}
                                </ul>

                                <div className="flex flex-wrap gap-2">
                                    {exp.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="px-2.5 py-1 text-xs font-medium rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-400"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
