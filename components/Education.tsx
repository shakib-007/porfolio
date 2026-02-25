'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Award, Star } from 'lucide-react'

export default function Education() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section id="education" className="py-24 bg-white dark:bg-slate-900">
            <div className="section-container" ref={ref}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-primary-500 font-mono text-sm font-semibold tracking-widest uppercase">Academic background</span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2">
                        Education &amp; <span className="gradient-text">Credentials</span>
                    </h2>
                    <div className="mt-4 w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mx-auto" />
                </motion.div>

                <div className="max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="relative p-8 rounded-2xl bg-gradient-to-br from-primary-50 to-indigo-50 dark:from-primary-900/20 dark:to-indigo-900/20 border border-primary-200 dark:border-primary-700/50 shadow-xl overflow-hidden"
                    >
                        {/* Background decoration */}
                        <div className="absolute top-0 right-0 w-48 h-48 opacity-5 dark:opacity-10">
                            <GraduationCap size={192} className="text-primary-500" />
                        </div>

                        <div className="relative z-10 flex flex-col sm:flex-row gap-6 items-start">
                            {/* Icon */}
                            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/30">
                                <GraduationCap size={30} className="text-white" />
                            </div>

                            <div className="flex-1">
                                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                            BSc in Computer Science &amp; Engineering
                                        </h3>
                                        <p className="text-primary-600 dark:text-primary-400 font-semibold mt-1">
                                            American International University-Bangladesh (AIUB)
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-100 dark:bg-accent-900/30 border border-accent-200 dark:border-accent-700/50">
                                        <Star size={13} className="text-accent-600 dark:text-accent-400 fill-current" />
                                        <span className="text-sm font-bold text-accent-700 dark:text-accent-300">CGPA: 3.80 / 4.00</span>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                        <Award size={14} className="text-primary-500" />
                                        <span>Computer Science &amp; Engineering</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                                        <Star size={14} className="text-primary-500" />
                                        <span>Dean&apos;s List Recognition</span>
                                    </div>
                                </div>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    {['Data Structures', 'Algorithms', 'Web Development', 'Database Systems', 'OOP', 'Software Engineering'].map((course) => (
                                        <span key={course} className="px-3 py-1 text-xs font-medium rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400">
                                            {course}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Certifications placeholder */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="mt-6 p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700"
                    >
                        <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                            <Award size={16} className="text-primary-500" />
                            Continuous Learning
                        </h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                            Continuously expanding expertise through hands-on project experience and staying current with
                            the latest advancements in React ecosystem, Next.js, TypeScript, and modern web development practices.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
