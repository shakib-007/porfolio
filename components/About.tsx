'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code2, Rocket, Users, Zap } from 'lucide-react'

const stats = [
    { label: 'Years Experience', value: '3+' },
    { label: 'Projects Delivered', value: '10+' },
    { label: 'Technologies', value: '15+' },
    { label: 'Happy Clients', value: '5+' },
]

const highlights = [
    {
        icon: Code2,
        title: 'Clean Architecture',
        desc: 'Passionate about writing maintainable, scalable code following best practices.',
    },
    {
        icon: Zap,
        title: 'Performance First',
        desc: 'Focused on optimizing load times, lazy loading, and delightful user experiences.',
    },
    {
        icon: Rocket,
        title: 'Modern Stack',
        desc: 'Proficient in React, Next.js, TypeScript, and Laravel for end-to-end solutions.',
    },
    {
        icon: Users,
        title: 'Team Player',
        desc: 'Experienced in Agile environments with cross-functional, collaborative teams.',
    },
]

export default function About() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section id="about" className="py-24 bg-white dark:bg-slate-900">
            <div className="section-container" ref={ref}>
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-primary-500 font-mono text-sm font-semibold tracking-widest uppercase">Get to know me</span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2">
                        About <span className="gradient-text">Me</span>
                    </h2>
                    <div className="mt-4 w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mx-auto" />
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Text */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.1 }}
                    >
                        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                            I&apos;m a <span className="font-semibold text-primary-600 dark:text-primary-400">Software Engineer</span> with
                            3+ years of experience building scalable and high-performance web applications
                            using <strong>React.js, Next.js, TypeScript,</strong> and <strong>Laravel</strong>.
                        </p>
                        <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                            Skilled in developing user-focused interfaces, integrating REST APIs, and optimizing
                            frontend performance. Passionate about clean architecture, modern UI engineering,
                            and solving real-world business problems through technology.
                        </p>
                        <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
                            Currently working at <span className="font-semibold text-primary-600 dark:text-primary-400">eGeneration PLC</span>,
                            where I build enterprise-grade applications, maintain CI/CD pipelines,
                            and contribute to cross-functional Agile teams.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                                    className="text-center p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                                >
                                    <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: Highlights */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                    >
                        {highlights.map((item, i) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                                className="group p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-primary-400 dark:hover:border-primary-600 hover:shadow-lg hover:shadow-primary-500/10 transition-all duration-300"
                            >
                                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md">
                                    <item.icon size={22} className="text-white" />
                                </div>
                                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
