import Image from 'next/image'
import { ArrowDown, ArrowUpRight, BookOpen, Compass, Globe2, HeartHandshake, Quote } from 'lucide-react'
import { ArrowLink, SectionLabel, Shell, StatStrip } from '@/components/site-shell'

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=85`

export default function Home() {
  return <Shell>
    <section className="hero">
      <Image src={img('photo-1544717305-2782549b5136')} alt="Students walking through a sunlit school campus" fill priority sizes="100vw" className="hero-image" />
      <div className="hero-overlay" />
      <div className="hero-content"><SectionLabel>Est. 1988 · Dehradun, India</SectionLabel><h1>Where the world<br /><i>opens up.</i></h1><p>An independent boarding school for curious minds, courageous hearts, and a life well lived.</p><div className="hero-actions"><ArrowLink href="/about">Discover our school</ArrowLink><a href="#introduction" className="scroll-cue"><ArrowDown size={18} /> Scroll to explore</a></div></div>
      <div className="hero-note">Learning is not preparation<br />for life. Learning is life.</div>
    </section>
    <div className="announcement"><span>Admissions open for 2026–27</span><ArrowLink href="/admissions">Explore admissions</ArrowLink></div>
    <section id="introduction" className="intro section-pad"><div><SectionLabel>More than a school</SectionLabel><h2>A campus that makes<br /><i>room for wonder.</i></h2></div><div className="intro-copy"><p className="lead">At IPS, education is an invitation to look closer. To ask better questions, take thoughtful risks, and find your own way through a world that is always changing.</p><ArrowLink href="/about">Meet our community</ArrowLink></div></section>
    <StatStrip />
    <section className="section-pad paper-section"><div className="section-head"><div><SectionLabel>How we learn</SectionLabel><h2>Built for the<br /><i>whole person.</i></h2></div><p>Strong foundations. Open horizons. Our approach brings rigorous academics into conversation with creativity, character, and the natural world.</p></div><div className="pillar-grid"><Pillar icon={<BookOpen />} title="Think deeply" text="Small classes and big questions turn knowledge into understanding." /><Pillar icon={<Compass />} title="Find your way" text="A culture of agency helps every student discover what they can contribute." /><Pillar icon={<HeartHandshake />} title="Live generously" text="We grow together, with empathy for our community and our wider world." /></div></section>
    <section className="campus-feature"><div className="campus-image"><Image src={img('photo-1509062522246-3755977927d7')} alt="Students learning together in a bright classroom" fill sizes="(max-width: 768px) 100vw, 55vw" /></div><div className="campus-copy"><SectionLabel>Life on campus</SectionLabel><h2>A day is never<br /><i>just a day.</i></h2><p>From sunrise hikes in the foothills to late-night conversations in the common room, campus life is where lessons become memories.</p><ArrowLink href="/about">See life at IPS</ArrowLink></div></section>
    <section className="section-pad reasons"><div className="section-head"><div><SectionLabel>The IPS difference</SectionLabel><h2>Come for the place.<br /><i>Stay for the people.</i></h2></div><p>Our community is made up of many stories, one shared belief: that education should leave you more alive to the world.</p></div><div className="reason-list"><Reason n="01" title="A truly international outlook" icon={<Globe2 />} /><Reason n="02" title="The confidence to be yourself" icon={<Compass />} /><Reason n="03" title="A lifelong circle of belonging" icon={<HeartHandshake />} /></div></section>
    <section className="quote-section"><Quote className="quote-icon" /><blockquote>“IPS gave me the freedom to become the person I was always trying to be.”</blockquote><span>— Ananya, Class of 2021</span></section>
    <section className="admissions-cta"><SectionLabel>Take the first step</SectionLabel><h2>Your next chapter<br /><i>starts here.</i></h2><ArrowLink href="/admissions">Explore admissions</ArrowLink></section>
  </Shell>
}
function Pillar({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) { return <article className="pillar"><div className="icon-box">{icon}</div><h3>{title}</h3><p>{text}</p></article> }
function Reason({ n, title, icon }: { n: string; title: string; icon: React.ReactNode }) { return <div className="reason"><span>{n}</span><h3>{title}</h3>{icon}</div> }
