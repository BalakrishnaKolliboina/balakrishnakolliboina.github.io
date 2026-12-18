import { useState } from 'react'
import {
  ArrowDown, ArrowUpRight, BrainCircuit, Check, Code2, Download,
  Github, Linkedin, Mail, Menu, Network, PanelsTopLeft, Send, X, Zap,
} from 'lucide-react'
import { experience, focusAreas, metrics, principles, profile, projects, skillGroups } from './data/portfolio'
import SectionHeading from './components/SectionHeading'
import Tag from './components/Tag'

const navItems = [
  ['Expertise', '#expertise'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Approach', '#approach'],
  ['Contact', '#contact'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Back to top">
          <span className="brand-mark">BK<span>.</span></span>
          <span className="brand-caption">TECHNICAL ARCHITECT</span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
          {navItems.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="status-dot" /> {profile.eyebrow}</div>
            <p className="hero-greeting">Hello, I'm</p>
            <h1>{profile.name}<span className="accent-dot">.</span></h1>
            <h2 className="hero-role">{profile.role}</h2>
            <p className="hero-headline">Designing systems that scale.<br /><span>Engineering what comes next.</span></p>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href={profile.resumePath} download><Download size={16} /> Download resume</a>
            </div>
            <div className="social-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={12} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={12} /></a>
              <a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a>
            </div>
          </div>
          <div className="hero-visual" aria-label="Abstract architecture illustration">
            <div className="visual-topline"><span>ENGINEERING MINDSET</span><span>EST. 2009 — NOW</span></div>
            <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
            <div className="core-card">
              <div className="core-icon"><BrainCircuit size={34} /></div>
              <span className="core-label">SYSTEMS THINKING</span>
              <strong>From vision<br />to execution.</strong>
              <span className="core-line" />
              <span className="core-foot">PEOPLE · PROCESS · TECHNOLOGY</span>
            </div>
            <div className="float-chip chip-top"><Code2 size={15} /> Clean architecture</div>
            <div className="float-chip chip-right"><Zap size={15} /> Agentic workflows</div>
            <div className="float-chip chip-bottom"><Network size={15} /> Scalable systems</div>
            <div className="visual-coordinate">17°23' N / 78°29' E</div>
          </div>
          <a href="#snapshot" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="snapshot section-wrap" id="snapshot">
          <div className="snapshot-intro"><span className="eyebrow">A QUICK SNAPSHOT</span><p>Experience built on solving real engineering challenges.</p></div>
          <div className="metric-grid">
            {metrics.map((metric) => <div className="metric" key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}
          </div>
        </section>

        <section className="content-section section-wrap" id="expertise">
          <SectionHeading index="01" eyebrow="WHAT I BRING" title="Architecture with an engineering mindset." description="A balanced approach across strategy, hands-on engineering and team enablement." />
          <div className="focus-grid">
            {focusAreas.map((item, index) => {
              const Icon = [PanelsTopLeft, Code2, Network, BrainCircuit][index]
              return <article className="focus-card" key={item.number}>
                <div className="card-top"><span>{item.number}</span><Icon size={21} /></div>
                <h3>{item.title}</h3><p>{item.detail}</p><span className="card-rule" />
              </article>
            })}
          </div>
          <div className="skills-panel">
            <div className="skills-title"><span className="eyebrow">TECHNOLOGY LANDSCAPE</span><h3>Tools I use to turn ideas into products.</h3></div>
            <div className="skill-groups">
              {skillGroups.map(group => <div className="skill-group" key={group.title}><h4>{group.title}</h4><div className="tag-list">{group.items.map(item => <Tag key={item}>{item}</Tag>)}</div></div>)}
            </div>
          </div>
        </section>

        <section className="content-section section-wrap" id="experience">
          <SectionHeading index="02" eyebrow="THE JOURNEY" title="Experience shaped by delivery." description="A career-long focus on building useful software, strengthening teams and evolving engineering practices." />
          <div className="timeline">
            {experience.map((item, index) => <article className="timeline-item" key={item.title}>
              <div className="timeline-marker">{String(index + 1).padStart(2, '0')}</div>
              <div className="timeline-content"><span className="eyebrow">{item.period}</span><h3>{item.title}</h3><h4>{item.company}</h4><p>{item.description}</p><div className="tag-list">{item.tags.map(tag => <Tag key={tag}>{tag}</Tag>)}</div></div>
            </article>)}
          </div>
        </section>

        <section className="content-section section-wrap" id="projects">
          <SectionHeading index="03" eyebrow="SELECTED WORK" title="Ideas translated into outcomes." description="Representative initiatives across enterprise platforms, field operations and AI-enabled engineering. Detailed case studies can be added as they are approved for public sharing." />
          <div className="project-grid">
            {projects.map(project => <article className={`project-card ${project.accent}`} key={project.id}>
              <div className="project-meta"><span>PROJECT / {project.id}</span><span>{project.category}</span></div>
              <div className="project-art"><div className="art-window"><div className="art-window-head"><i /><i /><i /><span>architecture.view</span></div><div className="art-nodes"><span /><b /><span /><b /><span /></div><div className="art-bars"><i /><i /><i /></div></div><div className="art-orbit" /></div>
              <h3>{project.title}</h3><p className="project-summary">{project.summary}</p>
              <div className="contribution"><span>MY FOCUS</span><p>{project.contribution}</p></div>
              <div className="tag-list">{project.stack.map(tag => <Tag key={tag}>{tag}</Tag>)}</div>
            </article>)}
          </div>
        </section>

        <section className="content-section section-wrap" id="approach">
          <SectionHeading index="04" eyebrow="HOW I THINK" title="Good engineering is intentional." description="The principles that guide architecture decisions and the way I work with teams." />
          <div className="principle-grid">
            {principles.map((principle, index) => <article className="principle" key={principle.title}><span>0{index + 1} / PRINCIPLE</span><h3>{principle.title}</h3><p>{principle.text}</p></article>)}
          </div>
          <div className="agentic-banner">
            <div className="agentic-icon"><BrainCircuit size={27} /></div>
            <div><span className="eyebrow">THE NEXT ENGINEERING FRONTIER</span><h3>Human-led. Agent-enabled. Evaluation-driven.</h3><p>Exploring practical Agentic AI patterns that bring repeatability and leverage to the software delivery lifecycle — without compromising engineering judgement.</p></div>
            <a href="#contact" aria-label="Discuss Agentic AI"><ArrowUpRight size={22} /></a>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-card">
            <span className="eyebrow">05 / START A CONVERSATION</span>
            <h2>Have a complex problem<br />worth solving<span className="accent-dot">?</span></h2>
            <p>Whether it's architecture, engineering leadership or Agentic AI adoption, I'd be glad to connect and exchange ideas.</p>
            <div className="contact-actions"><a className="button button-primary" href={`mailto:${profile.email}?subject=Let's%20connect`}><Send size={16} /> Get in touch <ArrowUpRight size={16} /></a><button className="button button-ghost" onClick={copyEmail}>{copied ? <Check size={16} /> : <Mail size={16} />}{copied ? 'Email copied' : profile.email}</button></div>
            <div className="contact-bottom"><span>BASED IN {profile.location.toUpperCase()}</span><span>DESIGN → CODE → DELIVER</span></div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">BK<span>.</span></span></a>
        <span>© {new Date().getFullYear()} {profile.name}. Built with intention.</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
