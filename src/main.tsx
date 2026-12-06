import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import './styles.css'

const projects = [
  { slug: 'nextech', name: 'Nextech', category: 'Full-stack product', summary: 'A product discovery platform, designed and coded independently.', ownership: 'Independent design & implementation', href: 'https://nextech-product-hunt.web.app/', repo: 'https://github.com/bashir-al-lazim/nextech-client', tone: 'rose' },
  { slug: 'folio', name: 'Folio', category: 'Full-stack platform', summary: 'Assignment management with role-aware workflows, PDF preview, notifications and feedback.', ownership: 'Independent design & implementation', repo: 'https://github.com/bashir-al-lazim/Folio', tone: 'sand' },
  { slug: 'pyroparallel', name: 'PyroParallel', category: 'Systems · simulation', summary: 'Serial and parallel wildfire simulation, with experiments shaped around performance.', ownership: 'Concept & design by Bashir · AI-assisted implementation', repo: 'https://github.com/bashir-al-lazim/PyroParallel', tone: 'plum' },
  { slug: 'cattle-monitoring', name: 'Cattle Monitoring', category: 'Applied AI · university team', summary: 'Detection, occupancy monitoring and event insights through a Streamlit interface.', ownership: 'University team project · AI-assisted implementation', repo: 'https://github.com/Hasinish/cattle-monitoring-yolov8', tone: 'green' },
]

function SiteHeader() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const links = [
    { label: 'Home', to: '/' }, { label: 'About', to: '/portfolio/about' },
    { label: 'Work', to: '/portfolio/projects' }, { label: 'Play', to: '/adventure' }, { label: 'Contact', to: '/portfolio/contact' },
  ]
  const isActive = (to: string) => to === '/portfolio/projects' ? location.pathname.startsWith(to) : to === '/portfolio/about' || to === '/portfolio/contact' ? location.pathname === to : to === '/' ? location.pathname === '/' || location.pathname === '/portfolio' : location.pathname === to
  return <header className="site-header"><div className="header-inner">
    <Link className="brand" to="/portfolio" aria-label="Bashir Al Lazim, portfolio home" onClick={() => setOpen(false)}>
      <span className="brand-mark">B.</span><span className="brand-copy"><strong>Md. Bashir Al Lazim</strong><small>SOFTWARE DEVELOPER</small></span>
    </Link>
    <button className="menu-toggle" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}<span aria-hidden="true">{open ? ' ×' : ' +'} </span></button>
    <nav id="primary-navigation" className={`primary-nav${open ? ' is-open' : ''}`} aria-label="Primary navigation">
      {links.map(link => <Link key={link.label} to={link.to} aria-current={isActive(link.to) ? 'page' : undefined} onClick={() => setOpen(false)}>{link.label}</Link>)}
    </nav>
  </div></header>
}

function SiteFooter() {
  return <footer className="site-footer"><div className="footer-inner"><p>Thoughtfully building, one system at a time.</p><nav aria-label="Social links">
    <a href="https://github.com/bashir-al-lazim" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
    <a href="https://linkedin.com/in/md-bashir-al-lazim" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
    <a href="mailto:md.bashirallazim@gmail.com">Email <span aria-hidden="true">↗</span></a>
  </nav><small>© Md. Bashir Al Lazim</small></div></footer>
}

function Landscape() {
  return <div className="landscape" aria-hidden="true"><svg viewBox="0 0 620 470" role="presentation" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="moon" cx="38%" cy="32%"><stop stopColor="#c35b72"/><stop offset=".62" stopColor="#8e1737"/><stop offset="1" stopColor="#5a1029"/></radialGradient><pattern id="moon-grain" width="31" height="27" patternUnits="userSpaceOnUse"><circle cx="5" cy="9" r="1.4" fill="#f5b0a6" opacity=".3"/><circle cx="21" cy="18" r="2" fill="#361b2a" opacity=".35"/><path d="M2 23q8-5 13 0" fill="none" stroke="#f6c2b5" strokeWidth="1" opacity=".2"/></pattern></defs>
    <circle cx="426" cy="135" r="100" fill="url(#moon)"/><circle cx="426" cy="135" r="100" fill="url(#moon-grain)"/>
    <path d="m0 304 87-74 38 31 91-113 39 43 64-88 49 69 51-46 61 83 38-33 102 87v207H0Z" fill="#4f3038"/>
    <path d="m170 261 46-113 39 43-18-5-19 11-16-4-17 19-7-2zM316 172l42-69 49 69-21-13-15 5-13-11-14 13-12-3zM427 209l31-46 61 83-29-17-15 5-22-15-12 6z" fill="#f4e9dd"/>
    <path d="M0 340q88-56 180-21t171-7q110-51 269 16v142H0Z" fill="#9b5967"/>
    <path d="M0 384q89-55 176-15 88 40 171-2t273 6v97H0Z" fill="#6f293f"/>
    <path d="M0 423q101-37 196 3 88 37 190-4t234 9v39H0Z" fill="#4c2734"/>
    <g fill="#30232b"><path d="M510 257q-9-67 8-128l10 2q-16 63-7 123z"/><path d="M516 174q-42-39-72-45l4-8q45 12 77 48zm3-12q34-48 75-57l3 9q-40 13-70 57zm-2-21q-8-45 6-77l9 4q-15 39-6 73z"/><path d="M453 127q-20-21-44-24 22-4 46 15m76-5q23-25 51-26-27 9-45 33m-35-58q-3-24 5-41 8 20 2 42"/></g>
    <g fill="#a84761"><circle cx="450" cy="118" r="7"/><circle cx="466" cy="130" r="6"/><circle cx="487" cy="99" r="7"/><circle cx="539" cy="112" r="7"/><circle cx="557" cy="98" r="6"/><circle cx="579" cy="113" r="8"/><circle cx="527" cy="82" r="6"/><circle cx="491" cy="72" r="5"/></g>
    <path d="M245 352q20-30 49-32l19 12 4 20-22 8-40-1z" fill="#30232b"/><circle cx="284" cy="303" r="12" fill="#30232b"/><path d="m270 316 29 6 7 24-32 8-17-14z" fill="#49303a"/><path d="m280 320 16 4 6 18-17 7-12-12z" fill="#9b5967"/><path d="m267 345-31 19m51-14 29 15" stroke="#30232b" strokeWidth="9" strokeLinecap="round"/><path d="m283 307 28 12 10 17m-46-8-15 12" fill="none" stroke="#30232b" strokeWidth="6" strokeLinecap="round"/><path d="M235 375h99l28 12H212z" fill="#382832"/>
    <g fill="none" stroke="#382832" strokeWidth="3" strokeLinecap="round"><path d="M118 119q11-11 22 0 11-11 22 0"/><path d="M165 91q9-9 18 0 9-9 18 0"/><path d="M219 122q8-8 16 0 8-8 16 0"/></g>
  </svg></div>
}

function ProjectArtwork({ slug }: { slug: string }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  if (slug === 'nextech') return <svg viewBox="0 0 160 74" aria-hidden="true"><path d="M8 62 52 12h20L28 62zM44 62l44-50h20L64 62z" fill="currentColor"/><path d="M96 52h53M107 39h42M119 26h30" {...common}/></svg>
  if (slug === 'folio') return <svg viewBox="0 0 160 74" aria-hidden="true"><path d="m16 19 24-12 24 12-24 13zM16 32l24 13 24-13M16 45l24 13 24-13" {...common}/><rect x="83" y="9" width="62" height="43" rx="3" {...common}/><path d="M76 61h76l-8-9H84zM93 19h42M93 27h29M93 35h36" {...common}/></svg>
  if (slug === 'pyroparallel') return <svg viewBox="0 0 160 74" aria-hidden="true"><path d="M25 58q-8-12 2-21-2-13 10-19 8 7 3 16 14-5 17-18 18 18 3 37-8 12-24 5z" fill="currentColor"/><path d="M22 64h122M78 56l14-11 13 8 15-17 19 10" {...common}/><path d="m112 20 8-8 8 8-8 8zM134 29l6-6 6 6-6 6z" fill="currentColor"/></svg>
  return <svg viewBox="0 0 160 74" aria-hidden="true"><path d="M25 55q3-21 23-24 18 1 21 23l-7 8H33zM36 31l-8-13 17 5m18 7 8-13-17 6M37 39h4m17 0h4m-16 9q6 6 12 0" {...common}/><path d="M10 64h140M95 53q5-20 22-22 18 2 23 22M108 31q8-9 16 0M95 46h-9m63 0h-9" {...common}/><path d="M9 52q13-10 26-1m99-3q9-8 18-2" {...common}/></svg>
}

function ProjectCard({ project }: { project: typeof projects[number] }) {
  return <article className={`project-card ${project.tone}`}><div className="project-card-top"><span>{project.category}</span><span className="project-number">0{projects.indexOf(project) + 1}</span></div><div className="project-art"><ProjectArtwork slug={project.slug}/></div>
    <h3><Link to={`/portfolio/projects/${project.slug}`}>{project.name}<span aria-hidden="true"> ↗</span></Link></h3><p>{project.summary}</p>
    <div className="project-card-bottom"><small>{project.ownership}</small><a href={project.href ?? project.repo} target="_blank" rel="noreferrer" aria-label={`View ${project.name} repository or demo`}>Explore <span aria-hidden="true">↗</span></a></div>
  </article>
}

function PortfolioHome() {
  return <><SiteHeader /><main>
    <section className="hero page-width"><div className="hero-copy"><p className="eyebrow"><span className="eyebrow-dot"/> SOFTWARE · AI · INFRASTRUCTURE</p><h1>Building useful systems with code, AI, and infrastructure.</h1><p className="hero-intro">I’m Bashir, a computer science student exploring the craft of software—from thoughtful web products to applied AI and the systems beneath them.</p><div className="hero-actions"><Link className="button button-primary" to="/portfolio/projects">Explore selected work <span aria-hidden="true">↗</span></Link><Link className="text-link" to="/portfolio/contact">Get in touch <span aria-hidden="true">→</span></Link></div></div>
      <Landscape /><div className="hero-note"><span>FIG. 01</span> A steady path through curious terrain</div>
    </section>
    <section className="work-section page-width"><div className="section-heading"><div><p className="eyebrow">A FEW THINGS I’VE MADE</p><h2>Selected work<span className="heading-period">.</span></h2></div><Link className="text-link" to="/portfolio/projects">View all projects <span aria-hidden="true">→</span></Link></div><div className="project-grid">{projects.map(project => <ProjectCard key={project.slug} project={project}/>)}</div></section>
    <section className="experience-section"><div className="experience-inner page-width"><div><p className="eyebrow">THE LEARNING CONTINUES</p><h2>Grounded in study.<br/>Growing through practice.</h2></div><div className="experience-items"><article><span className="item-index">01 / EDUCATION</span><h3>BRAC University</h3><p>Currently pursuing a B.Sc. in Computer Science and Engineering.</p></article><article><span className="item-index">02 / EXPERIENCE</span><h3>Business Automation Ltd.</h3><p>Independent internship with the CIRT &amp; Infra Team.</p></article></div><Link to="/portfolio/about" className="text-link experience-link">A little more about me <span aria-hidden="true">→</span></Link></div></section>
    <section className="adventure-invite page-width"><div className="invite-flower" aria-hidden="true">✳</div><div><p className="eyebrow">A DIFFERENT WAY TO EXPLORE</p><h2>Take the scenic route.</h2><p>There’s a small interactive world where projects and learning become places to wander.</p></div><Link className="button button-outline" to="/adventure">Visit adventure mode <span aria-hidden="true">↗</span></Link></section>
  </main><SiteFooter /></>
}

function RoutePlaceholder({ title }: { title: string }) { return <main className="page"><p className="eyebrow">B. Md. Bashir Al Lazim</p><h1>{title}</h1><p>This page is a foundation placeholder.</p></main> }
function ProjectPlaceholder() { const { slug } = useParams(); return <RoutePlaceholder title={`Project: ${slug ?? ''}`} /> }
function App() { return <BrowserRouter><Routes><Route path="/" element={<RoutePlaceholder title="Home" />} /><Route path="/portfolio" element={<PortfolioHome />} /><Route path="/portfolio/about" element={<RoutePlaceholder title="About" />} /><Route path="/portfolio/projects" element={<RoutePlaceholder title="Projects" />} /><Route path="/portfolio/projects/:slug" element={<ProjectPlaceholder />} /><Route path="/portfolio/contact" element={<RoutePlaceholder title="Contact" />} /><Route path="/adventure" element={<RoutePlaceholder title="Adventure" />} /><Route path="*" element={<RoutePlaceholder title="Page not found" />} /></Routes></BrowserRouter> }

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)
