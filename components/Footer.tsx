'use client'

import { Github, Linkedin, Mail, Heart, Code2 } from 'lucide-react'

const links = [
    { href: 'https://github.com/shakib-007', icon: Github, label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/shakib007/', icon: Linkedin, label: 'LinkedIn' },
    { href: 'mailto:shakibur.rahman.fahim@gmail.com', icon: Mail, label: 'Email' },
]

const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
]

export default function Footer() {
    return (
        <footer className="bg-slate-900 dark:bg-slate-950 border-t border-slate-800 text-slate-400">
            <div className="section-container py-12">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Brand */}
                    <div className="flex flex-col items-center md:items-start gap-2">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                                <Code2 size={16} className="text-white" />
                            </div>
                            <span className="font-bold text-white text-lg gradient-text">Shakibur Rahman</span>
                        </div>
                        <p className="text-sm text-slate-500 text-center md:text-left">
                            Software Engineer · Dhaka, Bangladesh
                        </p>
                    </div>

                    {/* Nav links */}
                    <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(e) => {
                                    e.preventDefault()
                                    document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
                                }}
                                className="text-sm text-slate-500 hover:text-primary-400 transition-colors duration-200"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* Social links */}
                    <div className="flex items-center gap-3">
                        {links.map(({ href, icon: Icon, label }) => (
                            <a
                                key={label}
                                href={href}
                                target={href.startsWith('http') ? '_blank' : undefined}
                                rel="noopener noreferrer"
                                aria-label={label}
                                className="p-2.5 rounded-xl bg-slate-800 hover:bg-primary-900/60 text-slate-400 hover:text-primary-400 border border-slate-700 hover:border-primary-700 transition-all duration-200"
                            >
                                <Icon size={16} />
                            </a>
                        ))}
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-600">
                    <p>
                        © {new Date().getFullYear()} MD. Shakibur Rahman. All rights reserved.
                    </p>
                    <p className="flex items-center gap-1.5">
                        Built with <Heart size={13} className="text-red-500 fill-current" /> using Next.js &amp; Tailwind CSS
                    </p>
                </div>
            </div>
        </footer>
    )
}
