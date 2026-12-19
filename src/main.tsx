import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Check, Code2, Copy, GraduationCap, Github, Linkedin, Mail, Menu, Printer, X } from 'lucide-react'
import { profile, projects, skillGroups, type Project } from './content'
import './styles.css'

const navigation = [['work', 'Projects'], ['about', 'About'], ['experience', 'Experience'], ['skills', 'Skills']]

function Brand() {
  return <a className="brand" href="#home" aria-label="Gunaseelan.G, home">
    <span className="brand-symbol">G<span>G</span></span>
    <span>{profile.name}<small>PORTFOLIO</small></span>
  </a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id) })
    }, { rootMargin: '-20% 0px -60% 0px' })
    ;['home', ...navigation.map(([id]) => id), 'contact'].forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
  return <header className="header"><div className="header-inner">
    <Brand/>
    <nav className={open ? 'navigation open' : 'navigation'} aria-label="Main navigation">
      {navigation.map(([id, label]) => <a key={id} className={active === id ? 'active' : ''} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <div className="header-actions"><a href="#contact" className="header-contact">Contact <ArrowUpRight size={16}/></a>
      <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </div></header>
}

function Portrait() {
  const panelRef = useRef<HTMLDivElement>(null)
  function handleMove(e: PointerEvent<HTMLDivElement>) {
    const el = panelRef.current
    if (!el || e.pointerType !== 'mouse') return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty('--tilt-x', (-y * 8).toFixed(2) + 'deg')
    el.style.setProperty('--tilt-y', (x * 8).toFixed(2) + 'deg')
  }
  function handleLeave() {
    panelRef.current?.style.setProperty('--tilt-x', '0deg')
    panelRef.current?.style.setProperty('--tilt-y', '0deg')
  }
  return <div ref={panelRef} className="portrait-panel" onPointerMove={handleMove} onPointerLeave={handleLeave}>
    <div className="portrait-grid" aria-hidden="true"/>
    <div className="portrait-orbit orbit-one" aria-hidden="true"/><div className="portrait-orbit orbit-two" aria-hidden="true"/>
    <div className="portrait-top"><span>{profile.college.split(' ')[0].toUpperCase()} · {profile.graduation}</span><span aria-hidden="true">✳</span></div>
    <div className="portrait-scene">
      <div className="portrait-arch"><img src="/gunaseelan-portrait.webp" alt="Gunaseelan.G in a formal suit" fetchPriority="high"/></div>
      <div className="portrait-caption"><span className="caption-dot"/><div><span>{profile.name}</span><small>CSE Student</small></div><span className="caption-mark">{profile.initials}</span></div>
    </div>
    <div className="floating-code" aria-hidden="true">&lt;/&gt;</div>
    <div className="floating-tag" aria-hidden="true"><span>●</span> AI + Web</div>
    <div className="portrait-sphere" aria-hidden="true"/>
  </div>
}

function Hero() {
  return <section id="home" className="hero wrap">
    <div className="hero-copy">
      <div className="eyebrow"><span className="eyebrow-line"/> PERSONAL PORTFOLIO</div>
      <h1>Hello, I’m<br/><em>Gunaseelan.G</em></h1>
      <p className="hero-description">A Computer Science Engineering student building thoughtful web experiences and exploring AI-powered solutions.</p>
      <div className="hero-actions"><a href="#work" className="button-primary">Explore projects <ArrowDown size={18}/></a><a href="#contact" className="button-secondary">Get in touch <ArrowUpRight size={17}/></a></div>
      <div className="social-row"><span>Find me on</span><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={19}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={19}/></a></div>
    </div>
    <Portrait/>
  </section>
}

function Highlights() {
  return <div className="highlights wrap" aria-label="Profile highlights">
    <div><span className="highlight-value">2028</span><span>Expected graduation</span></div>
    <div><span className="highlight-value">CSE</span><span>Engineering discipline</span></div>
    <div><span className="highlight-value">AI + Web</span><span>Areas of interest</span></div>
  </div>
}

function SectionHeading({ number, label, title, description }: { number: string; label: string; title: string; description?: string }) {
  return <div className="section-heading"><div className="eyebrow"><span className="section-number">{number}</span> / {label}</div><h2>{title}<span className="period">.</span></h2>{description && <p>{description}</p>}</div>
}

function ProjectArt({ art }: { art: Project['art'] }) {
  return <div className={'project-art art-' + art} aria-hidden="true">
    <div className="art-grid"/>
    {art === 'medical' && <><div className="art-orb"/><div className="medical-cross">✚</div><div className="art-window medical-window"><div className="art-window-bar"><i/><i/><i/><b>MedAI</b></div><div className="medical-ui"><span>HEALTH OVERVIEW</span><strong>Wellness dashboard</strong><div className="medical-chart"><svg viewBox="0 0 220 45" preserveAspectRatio="none"><path d="M0 32 L24 30 37 21 49 32 66 31 78 11 88 39 101 25 117 28 132 16 150 23 165 14 184 19 198 8 220 11" fill="none" stroke="#0c8b84" strokeWidth="3"/></svg></div></div></div></>}
    {art === 'learning' && <><div className="learning-ring"/><div className="art-window learning-window"><div className="art-window-bar"><i/><i/><i/><b>CogniLearn</b></div><div className="learning-ui"><span>LEARNING SPACE</span><strong>Learn your way</strong><div className="lesson-blocks"><i/><i/><i/></div></div></div></>}
    {art === 'data' && <><div className="data-orbit"/><div className="art-window data-window"><div className="art-window-bar"><i/><i/><i/><b>Analysis notebook</b></div><div className="data-ui"><span>DATA EXPLORATION</span><strong>Trend analysis</strong><div className="bars">{[32,48,39,65,55,76,61,89,72,94].map((h,i) => <i key={i} style={{height: h + '%'}}/>)}</div></div></div></>}
    {art === 'store' && <><div className="store-ring"/><div className="art-window store-window"><div className="art-window-bar"><i/><i/><i/><b>Storefront</b></div><div className="store-ui"><span>PRODUCT GRID</span><strong>Discover products</strong><div className="product-blocks"><i/><i/><i/><i/></div></div></div></>}
    <span className="art-index">FIG. {art === 'medical' ? '01' : art === 'learning' ? '02' : art === 'data' ? '03' : '04'}</span>
  </div>
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { const dialog = ref.current; dialog?.showModal(); return () => { dialog?.close() } }, [])
  return <dialog ref={ref} className="project-dialog" onClose={onClose} onClick={e => { if (e.target === e.currentTarget) ref.current?.close() }}>
    <button className="dialog-close" aria-label="Close project details" onClick={() => ref.current?.close()}><X size={20}/></button>
    <ProjectArt art={project.art}/>
    <div className="dialog-body"><div className="eyebrow">PROJECT {project.id} / {project.type}</div><h2>{project.title}</h2>
      <p>{project.description}</p><h3>Project focus</h3><p>{project.challenge}</p>
      <h3>Features explored</h3><ul>{project.features.map(f => <li key={f}>{f}</li>)}</ul>
      <div className="tags">{project.technologies.map(t => <span key={t}>{t}</span>)}</div>
      {project.link && <a className="button-primary" href={project.link} target="_blank" rel="noreferrer">Visit live project <ArrowUpRight size={17}/></a>}
    </div>
  </dialog>
}

function Work() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const visible = filter === 'All' ? projects : projects.filter(p => p.filter === filter || (filter === 'Web apps' && p.art === 'medical'))
  useEffect(() => {
    const preparePrint = () => { flushSync(() => setFilter('All')) }
    window.addEventListener('beforeprint', preparePrint)
    return () => window.removeEventListener('beforeprint', preparePrint)
  }, [])
  return <section id="work" className="work-section"><div className="wrap">
    <SectionHeading number="01" label="SELECTED WORK" title="Projects" description="A selection of web, AI and data projects, from concept to hands-on practice."/>
    <div className="filters" aria-label="Filter projects">{['All', 'AI projects', 'Web apps', 'Data analysis'].map(f => <button key={f} className={filter === f ? 'selected' : ''} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}</div>
    <div className="project-grid">{visible.map(p => <article className="project-card" key={p.id}>
      <button className="project-open" onClick={() => setSelected(p)} aria-label={'View ' + p.title + ' details'}>
        <ProjectArt art={p.art}/><div className="project-body"><div className="project-meta"><span>{p.category}</span><span>{p.id}</span></div>
          <div className="project-title"><h3>{p.title}</h3><span><ArrowUpRight size={19}/></span></div>
          <p>{p.description}</p><div className="tags">{p.technologies.map(t => <span key={t}>{t}</span>)}</div>
        </div>
      </button>
    </article>)}</div>
    {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)}/>}
  </div></section>
}

function About() {
  return <section id="about" className="section wrap">
    <div className="two-column"><SectionHeading number="02" label="PROFILE" title="About me"/>
      <div className="about-copy"><p className="lead">I enjoy turning ideas into useful digital experiences.</p>
        <p>I’m pursuing {profile.degree} at {profile.college}, with graduation expected in {profile.graduation}. My interests span web development, AI and data analysis.</p>
        <p>Through projects in healthcare and inclusive education, an internship and student community activities, I’m developing my technical skills alongside communication and teamwork.</p>
        <div className="education"><GraduationCap size={24}/><div><strong>{profile.college}</strong><span>{profile.degree} · Class of {profile.graduation}</span></div></div>
      </div>
    </div>
  </section>
}

function Experience() {
  return <section id="experience" className="experience-section"><div className="wrap two-column">
    <SectionHeading number="03" label="JOURNEY" title="Experience"/>
    <div className="timeline">
      <div className="timeline-item"><span className="timeline-dot"/><div className="timeline-label">INTERNSHIP</div><h3>Data Science Intern</h3><strong>CodeAlpha · Virtual</strong><p>Worked on Python-based data analysis tasks, including exploring unemployment trends and visualizing findings.</p></div>
      <div className="timeline-item"><span className="timeline-dot"/><div className="timeline-label">STUDENT COMMUNITY</div><h3>Outreach Team Member</h3><strong>Tech Community at Kathir</strong><p>Supported community outreach and student participation in technical events.</p></div>
      <div className="timeline-item"><span className="timeline-dot"/><div className="timeline-label">TEAM PROJECT</div><h3>TechSpark · CogniLearn AI</h3><strong>Collaborative development</strong><p>Contributed to an inclusive learning project focused on accessible education and assistive communication.</p></div>
    </div>
  </div></section>
}

function Skills() {
  return <section id="skills" className="section wrap">
    <SectionHeading number="04" label="TOOLKIT" title="Skills" description="Technologies and capabilities explored through projects and practical work."/>
    <div className="skill-grid">{skillGroups.map((g,i) => <div className="skill-card" key={g.title}>
      <div className="skill-icon">{i === 0 ? <Code2/> : i === 1 ? <BookOpen/> : i === 2 ? <Github/> : <span>✳</span>}</div>
      <h3>{g.title}</h3><div className="tags">{g.items.map(t => <span key={t}>{t}</span>)}</div>
    </div>)}</div>
  </section>
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); if (timer.current) clearTimeout(timer.current); timer.current = setTimeout(() => setCopied(false), 2200) }
    catch { window.location.href = 'mailto:' + profile.email }
  }
  return <section id="contact" className="contact-section"><div className="wrap">
    <div className="contact-panel"><div><div className="eyebrow">05 / CONTACT</div><h2>Let’s connect<span>.</span></h2><p>For IT opportunities, internships and project conversations, feel free to reach out.</p><a className="contact-email" href={'mailto:' + profile.email}>{profile.email}</a></div>
      <div className="contact-actions"><a className="button-primary" href={'mailto:' + profile.email}><Mail size={18}/> Email me <ArrowRight size={17}/></a>
        <button className="copy-button" onClick={copyEmail} aria-label="Copy email address">{copied ? <Check size={18}/> : <Copy size={18}/>} {copied ? 'Copied' : 'Copy email'}</button>
        <span className="sr-only" role="status">{copied ? 'Email copied to clipboard' : ''}</span>
      </div>
    </div>
  </div></section>
}

function App() {
  return <><Header/><main><Hero/><Highlights/><Work/><About/><Experience/><Skills/><Contact/></main>
    <footer className="footer"><div className="wrap"><span>© {new Date().getFullYear()} {profile.name}</span>
      <button onClick={() => window.print()}><Printer size={15}/> Print profile</button><a href="#home">Back to top ↑</a>
    </div></footer>
  </>
}

createRoot(document.getElementById('root')!).render(<App/>)
