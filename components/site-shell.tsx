'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { href: '/about', label: 'Our School' },
  { href: '/admissions', label: 'Admissions' },
  { href: '/contact', label: 'Contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="The Indian Public School home">
        <span className="brand-mark">IPS</span>
        <span className="brand-copy"><strong>The Indian</strong><em>Public School</em></span>
      </Link>
      <nav className={open ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
        {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
        <Link className="nav-apply" href="/admissions" onClick={() => setOpen(false)}>Begin your journey <ArrowUpRight size={16} /></Link>
      </nav>
      <button className="menu-button" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </header>
  )
}

export function Footer() {
  return <footer className="footer"><div className="footer-top"><div><span className="eyebrow">A place to become</span><h2>Find your place<br /><i>in the story.</i></h2></div><Link className="circle-arrow" href="/contact" aria-label="Contact us"><ArrowUpRight /></Link></div><div className="footer-bottom"><span>© {new Date().getFullYear()} The Indian Public School</span><span>Dehradun · Mussoorie · International Community</span><span>Built on curiosity and care.</span></div></footer>
}

export function Shell({ children }: { children: React.ReactNode }) { return <><Header /><main>{children}</main><Footer /></> }

export function SectionLabel({ children }: { children: React.ReactNode }) { return <span className="eyebrow">{children}</span> }

export function PageIntro({ kicker, title, children }: { kicker: string; title: React.ReactNode; children?: React.ReactNode }) { return <section className="page-intro"><SectionLabel>{kicker}</SectionLabel><h1>{title}</h1>{children && <p>{children}</p>}</section> }

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) { return <Link className="arrow-link" href={href}>{children}<ArrowUpRight size={17} /></Link> }

export function StatStrip() { return <div className="stat-strip"><div><strong>35+</strong><span>years of learning</span></div><div><strong>24</strong><span>acres of campus</span></div><div><strong>28</strong><span>nations represented</span></div><div><strong>1</strong><span>shared purpose</span></div></div> }
