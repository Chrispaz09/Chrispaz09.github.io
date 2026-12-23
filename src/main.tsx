import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowDown, ArrowUpRight, ArrowRight, GitFork as Github, Link as Linkedin, Mail, Download, Code2, Layers3, Database, Server, Workflow, Braces, Menu, X, CheckCircle2, GitBranch, ShieldCheck, MapPin, ChevronDown, Activity, Sparkles} from 'lucide-react';
import {profile, projects, stack} from './content';
import './styles.css';
import headshot from "./assets/images/Portfolio Headshot.webp";
import nttDataLogo from "./assets/Images/companies/Launch by NTT Data Icon.png";
import morganWhiteLogo from "./assets/Images/companies/MWG icon.png";

const nav = [{label:'Projects', id:'projects'}, {label:'Experience',id:'experience'}, {label:'Stack',id:'stack'}, {label:'Contact',id:'contact'}];
function Tags({items}:{items:string[]}) {return <div className="tags">{items.map(t=><span key={t}>{t}</span>)}</div>}
function External({href, children, className=''}:{href:string;children:React.ReactNode;className?:string}){return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>}
function App(){
  const [menu,setMenu]=useState(false);
  const [expanded,setExpanded]=useState<string[]>([]);
  const toggle=(id:string)=>setExpanded(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="header"><div className="shell nav">
      <a href="#top" className="brand"><span className="brand-icon"><Code2 size={21}/></span><span>christian<span className="brand-dot">.</span>paz</span></a>
      <nav className={menu?'nav-links open':'nav-links'} aria-label="Main navigation">{nav.map(n=><a key={n.id} href={'#'+n.id} onClick={()=>setMenu(false)}>{n.label}</a>)}</nav>
      <External href={profile.github} className="nav-github"><Github size={17}/> GitHub <ArrowUpRight size={13}/></External>
      <button className="menu-button" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} onClick={()=>setMenu(v=>!v)}>{menu?<X/>:<Menu/>}</button>
    </div></header>
    <main id="main">
      <section className="shell hero" id="top">
        <div className="hero-content">
          <div className="eyebrow"><span className="status-dot"/> Open to Work</div>
          <h1>Hello, I'm Christian.<br/><span>Frontend + Backend + AI Empowered.</span></h1>
          <p>Software engineer with 7+ years of experience building reliable APIs and enterprise applications, and modernizing legacy systems.</p>
          <div className="hero-actions"><a className="button primary" href="#projects">Explore my work <ArrowDown size={17}/></a><External href={profile.github} className="button secondary"><Github size={18}/> View GitHub</External>{profile.resume&&<a className="button secondary" href={profile.resume} download><Download size={17}/> Résumé</a>}</div>
          <div className="location"><MapPin size={15}/> San Antonio, Texas</div>
        </div>
        <div className="hero-visual" aria-label="Engineering focus: API development, frontend applications, messaging, and data">
          <div className="relative overflow-hidden rounded-2xl border border-slate-700 bg-slate-900">
  <div className="relative w-full max-w-[480px] overflow-hidden rounded-2xl border border-slate-700 bg-slate-900">
  <img
    src={headshot}
    alt="Christian Paz - Software Engineer"
    className="aspect-[1/1] w-full object-cover object-top"
  />
</div>
</div>
          <div className="visual-divider"/>
          <div className="system-grid">
            <div><Server/><span>Backend</span><small>APIs & services</small></div>
            <div><Layers3/><span>Frontend</span><small>Full-stack UI</small></div>
            <div><Workflow/><span>Events</span><small>Kafka</small></div>
            <div><Database/><span>Data</span><small>SQL & EF Core</small></div>
          </div>
          <div className="visual-bottom"><span><CheckCircle2 size={14}/> Built for maintainability</span><span> C# <i/> TypeScript</span></div>
        </div>
      </section>

      <section className="shell proof"><div><strong>7+</strong><span>Years in software engineering</span></div><div><strong>3</strong><span>Industries served</span></div><div><strong>5+ hrs</strong><span>Weekly manual work saved</span></div></section>
      <section className="shell section" id="projects">
        <div className="section-heading"><div><h2>Engineering Projects<span>.</span></h2><p>Personal projects and real-world engineering experience.</p></div><External href={profile.github} className="text-link">GitHub profile <ArrowUpRight size={16}/></External></div>
        <article className="featured">
          <div className="featured-visual">
            <div className="stride-top"><div><span className="stride-icon"><Activity size={20}/></span><strong>Stride<span>Kit</span></strong></div><span className="preview-label">Architecture</span></div>
            <div className="arch-caption">A full-stack running companion</div>
            <div className="arch-flow"><div className="arch-node"><Layers3 size={19}/><span>React UI</span><small>TypeScript</small></div><ArrowDown className="arch-arrow" size={15}/><div className="arch-node"><Server size={19}/><span>ASP.NET Core API</span><small>.NET 10</small></div><ArrowDown className="arch-arrow" size={15}/><div className="arch-pair"><div className="arch-node"><ShieldCheck size={18}/><span>Domain</span><small>Business rules</small></div><div className="arch-node"><Database size={18}/><span>Persistence</span><small>EF Core / SQL</small></div></div></div>
            <div className="arch-bottom"><GitBranch size={14}/> GitHub Actions <span>•</span> Automated tests</div>
          </div>
          <div className="featured-copy"><div className="project-type"><span className="live-dot"/> Personal project · In development</div><h3>StrideKit</h3><p>A running companion designed to help athletes manage their shoe rotation, track mileage, and make informed footwear decisions.</p><Tags items={['C#','.NET 10','React','TypeScript','EF Core','SQL Server']}/><ul className="feature-list"><li><CheckCircle2/>Clean Architecture and domain-driven design</li><li><CheckCircle2/>Shoe lifecycle, running insights, and user management</li><li><CheckCircle2/>Automated tests and GitHub Actions CI</li></ul><div className="featured-actions"><External className="button primary" href={profile.github+'/StrideKit'}><Github size={17}/> Source code <ArrowUpRight size={15}/></External><button className="text-link" onClick={()=>toggle('stride')} aria-expanded={expanded.includes('stride')} aria-controls="stride-details">Project details <ChevronDown className={expanded.includes('stride')?'rotate':''} size={16}/></button></div>
          {expanded.includes('stride')&&<div className="detail" id="stride-details"><strong>Engineering approach</strong><p>Domain rules govern shoe retirement, archival and restoration. The API and EF Core persistence are separated from domain and application concerns. Unit and integration tests protect the core behavior. User management and run tracking are part of the evolving roadmap.</p></div>}</div>
        </article>
        <div className="project-grid">{projects.map((p,i)=>{const Icon=[Workflow,Layers3,ShieldCheck,Database][i];const open=expanded.includes(p.id);return <article className="project-card" key={p.id}><div className="project-card-top"><span className={'project-icon project-'+i}><Icon size={23}/></span><span className="category">{p.category}</span></div><h3>{p.title}</h3><p>{p.intro}</p><Tags items={p.stack}/><button className="text-link case-button" onClick={()=>toggle(p.id)} aria-expanded={open} aria-controls={p.id}> {open?'Close case study':'Read case study'} <ChevronDown size={15} className={open?'rotate':''}/></button>{open&&<div className="detail" id={p.id}><strong>Challenge</strong><p>{p.challenge}</p><strong>My contribution</strong><p>{p.contribution}</p><strong>Impact & focus</strong><p>{p.focus}</p></div>}</article>})}</div>
      </section>
      <section className="shell section" id="experience">
        <div className="section-heading"><div><h2>Experience<span>.</span></h2><p>Building software across healthcare, government, and insurance.</p></div></div>
        <div className="experience-grid"><article className="experience-card"><span className="company-mark"><div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white p-2"><img src={nttDataLogo} alt="NTT DATA logo" className="h-full w-full object-contain"/></div></span><div><span className="category">2022 – 2026</span><h3>.NET Developer</h3><h4>Launch by NTT DATA</h4><p>Developed enterprise .NET applications, reusable UI components, event-driven services and APIs. Collaborated with cross functional teams on healthcare systems and legacy modernization.</p></div></article><article className="experience-card"><span className="company-mark insurance"><div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white p-2"><img src={morganWhiteLogo} alt="NTT DATA logo" className="h-full w-full object-contain"/></div></span><div><span className="category">2018 – 2021</span><h3>Software Developer</h3><h4>Morgan White Group</h4><p>Developed insurance and administrative platforms, delivered full-stack features, automated workflows, and helped mentor college interns.</p></div></article></div>
      </section>
      <section className="shell section" id="stack">
        <div className="section-heading"><div><h2>Technical toolkit<span>.</span></h2><p>Technologies and practices I work with.</p></div></div>
        <div className="stack-grid">{stack.map((s,i)=>{const Icon=[Braces,Layers3,Database,GitBranch,Sparkles][i];return <article className="stack-card" key={s.title}><Icon size={22}/><h3>{s.title}</h3><Tags items={s.skills}/></article>})}</div>
      </section>
      <section className="shell section contact-section" id="contact"><div className="contact"><div><h2>Vision<span>.</span></h2><p>I'm interested in long-term product ownership, meaningful technical challenges, and building reliable software with a great team.</p></div><div className="contact-actions"><External href={profile.github} className="button primary"><Github size={18}/> View GitHub profile <ArrowUpRight size={14}/></External>{profile.linkedin&&<External href={profile.linkedin} className="button secondary"><Linkedin size={18}/> LinkedIn</External>}{profile.email&&<a href={'mailto:'+profile.email} className="button secondary"><Mail size={18}/> Email me</a>}</div></div></section>
    </main>
    <footer className="shell footer"><span>© {new Date().getFullYear()} Christian Paz</span><span>Built with React & TypeScript</span><a href="#top">Back to top <ArrowRight size={14}/></a></footer>
  </>
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
