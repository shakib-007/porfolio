'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, Github, Linkedin, MapPin, Send, MessageSquare, Copy, Check } from 'lucide-react'

const contactItems = [
    {
        icon: Mail,
        label: 'Email',
        value: 'shakibur.rahman.fahim@gmail.com',
        href: 'mailto:shakibur.rahman.fahim@gmail.com',
        color: 'from-red-500 to-orange-500',
    },
    {
        icon: Github,
        label: 'GitHub',
        value: 'github.com/shakib-007',
        href: 'https://github.com/shakib-007',
        color: 'from-slate-600 to-slate-800',
    },
    {
        icon: Linkedin,
        label: 'LinkedIn',
        value: 'linkedin.com/in/shakib007',
        href: 'https://www.linkedin.com/in/shakib007/',
        color: 'from-blue-600 to-blue-700',
    },
    {
        icon: MapPin,
        label: 'Location',
        value: 'Dhaka, Bangladesh',
        href: null,
        color: 'from-primary-500 to-indigo-600',
    },
]

export default function Contact() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })
    const [copied, setCopied] = useState(false)

    const copyEmail = () => {
        navigator.clipboard.writeText('shakibur.rahman.fahim@gmail.com')
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <section id="contact" className="py-24 bg-slate-50 dark:bg-slate-950">
            <div className="section-container" ref={ref}>
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-primary-500 font-mono text-sm font-semibold tracking-widest uppercase">Say hello</span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2">
                        Get In <span className="gradient-text">Touch</span>
                    </h2>
                    <div className="mt-4 w-16 h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full mx-auto" />
                    <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-lg mx-auto text-sm leading-relaxed">
                        I&apos;m currently open to new opportunities. Whether you have a project in mind, want to
                        collaborate, or just want to say hi — feel free to reach out!
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
                    {/* Left: Contact cards */}
                    <div className="space-y-4">
                        {contactItems.map((item, i) => (
                            <motion.div
                                key={item.label}
                                initial={{ opacity: 0, x: -20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                            >
                                {item.href ? (
                                    <a
                                        href={item.href}
                                        target={item.href.startsWith('http') ? '_blank' : undefined}
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:border-primary-400 dark:hover:border-primary-600 hover:shadow-lg hover:shadow-primary-500/10 transition-all duration-300 group"
                                    >
                                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-200`}>
                                            <item.icon size={20} className="text-white" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">{item.label}</p>
                                            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{item.value}</p>
                                        </div>
                                    </a>
                                ) : (
                                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-md`}>
                                            <item.icon size={20} className="text-white" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">{item.label}</p>
                                            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{item.value}</p>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>

                    {/* Right: CTA card */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-col justify-center p-8 rounded-2xl bg-gradient-to-br from-primary-600 to-indigo-700 relative overflow-hidden shadow-2xl shadow-primary-500/20"
                    >
                        {/* Background dots */}
                        <div className="absolute inset-0 opacity-10"
                            style={{
                                backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                                backgroundSize: '24px 24px',
                            }}
                        />

                        <div className="relative z-10">
                            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6">
                                <MessageSquare size={26} className="text-white" />
                            </div>

                            <h3 className="text-2xl font-bold text-white mb-3">Let&apos;s Work Together</h3>
                            <p className="text-primary-100 text-sm leading-relaxed mb-6">
                                I&apos;m available for freelance projects, full-time roles, and exciting collaborations.
                                Let&apos;s build something amazing together.
                            </p>

                            <div className="space-y-3">
                                <a
                                    href="mailto:shakibur.rahman.fahim@gmail.com"
                                    className="flex items-center justify-center gap-2 w-full py-3 px-5 bg-white text-primary-700 font-bold rounded-xl hover:bg-primary-50 transition-colors duration-200 text-sm shadow-lg"
                                >
                                    <Send size={15} />
                                    Send an Email
                                </a>
                                <button
                                    onClick={copyEmail}
                                    className="flex items-center justify-center gap-2 w-full py-3 px-5 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-200 text-sm"
                                >
                                    {copied ? <Check size={15} /> : <Copy size={15} />}
                                    {copied ? 'Copied!' : 'Copy Email Address'}
                                </button>
                            </div>

                            <p className="mt-6 text-primary-200 text-xs flex items-center gap-2">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-400"></span>
                                </span>
                                Available for new opportunities
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
