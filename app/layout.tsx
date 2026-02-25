import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'MD. Shakibur Rahman | Software Engineer',
  description: 'Software Engineer with 3+ years of experience building scalable web applications using React.js, Next.js, TypeScript, and Laravel. Based in Dhaka, Bangladesh.',
  keywords: ['Software Engineer', 'React.js', 'Next.js', 'TypeScript', 'Laravel', 'Frontend Developer', 'Bangladesh'],
  authors: [{ name: 'MD. Shakibur Rahman' }],
  creator: 'MD. Shakibur Rahman',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'MD. Shakibur Rahman | Software Engineer',
    description: 'Software Engineer with 3+ years of experience building scalable web applications.',
    siteName: 'MD. Shakibur Rahman Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MD. Shakibur Rahman | Software Engineer',
    description: 'Software Engineer with 3+ years of experience building scalable web applications.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
