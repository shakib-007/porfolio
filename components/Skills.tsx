'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const skillCategories = [
    {
        title: 'Frontend',
        color: 'from-blue-500 to-indigo-600',
        lightBg: 'bg-blue-50 dark:bg-blue-900/20',
        border: 'border-blue-200 dark:border-blue-800/50',
        skills: [
            { name: 'React.js', level: 90 },
            { name: 'Next.js', level: 88 },
            { name: 'TypeScript', level: 82 },
            { name: 'JavaScript', level: 92 },
            { name: 'Redux / RTK Query', level: 80 },
            { name: 'HTML & CSS', level: 95 },
            { name: 'Bootstrap / Reactstrap', level: 85 },
        ],
    },
    {
        title: 'Backend & Database',
        color: 'from-emerald-500 to-teal-600',
        lightBg: 'bg-emerald-50 dark:bg-emerald-900/20',
        border: 'border-emerald-200 dark:border-emerald-800/50',
        skills: [
            { name: 'Laravel', level: 78 },
            { name: 'REST APIs', level: 88 },
            { name: 'MySQL', level: 80 },
            { name: 'PostgreSQL', level: 75 },
        ],
    },
    {
        title: 'Tools & DevOps',
        color: 'from-orange-500 to-rose-600',
        lightBg: 'bg-orange-50 dark:bg-orange-900/20',
        border: 'border-orange-200 dark:border-orange-800/50',
        skills: [
            { name: 'Git / GitHub / GitLab', level: 90 },
            { name: 'Docker', level: 72 },
            { name: 'Jenkins (CI/CD)', level: 68 },
            { name: 'Postman', level: 88 },
            { name: 'VS Code', level: 95 },
        ],
    },
]

const techBadges = [
    'React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Redux',
    'RTK Query', 'Laravel', 'MySQL', 'PostgreSQL', 'Docker',
    'Jenkins', 'Git', 'REST APIs', 'HTML', 'CSS', 'Bootstrap',
]

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    return (
        <div ref={ref} className="mb-4">
            <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium text-slate-700 dark:text-slate-300">{name}</span>
                <span className="text-slate-400 dark:text-slate-500 font-mono text-xs">{level}%</span>
            </div>
            <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${level}%` } : { width: 0 }}
                    transition={{ duration: 1.2, delay, ease: 'easeOut' }}
                    className={`h-full rounded-full bg-gradient-to-r ${color}`}
                />
            </div>
        </div>
    )
}

export default function Skills() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section id="skills" className="py-24 bg-slate-50 dark:bg-slate-950">
            <div className="section-container" ref={ref}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-primary-500 font-mono text-sm font-semibold tracking-widest uppercase">What I work with</span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2">
                        Technical <span className="gradient-text">Skills</span>
                    </h2>
                    <div className="mt-4 w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mx-auto" />
                </motion.div>

                {/* Tech badge cloud */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="flex flex-wrap gap-2 justify-center mb-16"
                >
                    {techBadges.map((tech, i) => (
                        <motion.span
                            key={tech}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.3, delay: 0.1 + i * 0.04 }}
                            className="px-4 py-2 rounded-full text-sm font-medium bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shadow-sm hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400 hover:shadow-md transition-all duration-200 cursor-default"
                        >
                            {tech}
                        </motion.span>
                    ))}
                </motion.div>

                {/* Skill bars grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillCategories.map((cat, catIdx) => (
                        <motion.div
                            key={cat.title}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.2 + catIdx * 0.15 }}
                            className={`p-6 rounded-2xl ${cat.lightBg} border ${cat.border}`}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${cat.color}`} />
                                <h3 className="font-bold text-slate-900 dark:text-white">{cat.title}</h3>
                            </div>
                            {cat.skills.map((skill, skillIdx) => (
                                <SkillBar
                                    key={skill.name}
                                    name={skill.name}
                                    level={skill.level}
                                    color={cat.color}
                                    delay={0.3 + catIdx * 0.1 + skillIdx * 0.08}
                                />
                            ))}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
