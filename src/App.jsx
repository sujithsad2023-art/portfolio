import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Mail, Phone, MapPin, Code2,
  Wallet, ShieldCheck, Film,
  PenTool, FileText, Layers, Terminal
} from 'lucide-react'

// Inline LinkedIn SVG (lucide-react ships it as a named export that varies by version)
const LinkedInIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
)

/* ── ANIMATION VARIANTS ─────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0,  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
}
const stagger = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22,1,0.36,1], delay } }
})
const slideLeft = {
  hidden: { opacity: 0, x: -30 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22,1,0.36,1] } }
}

/* ── SECTION WRAPPER ─────────────────────────────────────────── */
function Section({ id, className = '', children }) {
  const ref   = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.section
      id={id} ref={ref} className={className}
      initial="hidden" animate={inView ? 'show' : 'hidden'}
    >
      <div className="container">{children}</div>
    </motion.section>
  )
}

/* ── NAVBAR ──────────────────────────────────────────────────── */
function Navbar() {
  return (
    <motion.nav className="navbar"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
    >
      <div className="navbar-inner">
        <a href="#hero" className="nav-logo">Sujith<span>S</span></a>
        <ul className="nav-links">
          {['About','Education','Skills','Projects','Contact'].map(s => (
            <li key={s}><a href={`#${s.toLowerCase()}`}>{s}</a></li>
          ))}
        </ul>
        <a href="mailto:sujithsiva189@gmail.com" className="nav-hire">Hire Me</a>
      </div>
    </motion.nav>
  )
}

/* ── HERO ────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-glow" />

      <motion.div className="hero-chip"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <span className="chip-dot" />
        Engineering Student · Available for Opportunities
      </motion.div>

      <motion.h1 className="hero-name"
        initial={{ opacity: 0, y: 50, letterSpacing: '-6px' }}
        animate={{ opacity: 1, y: 0, letterSpacing: '-3px' }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.22,1,0.36,1] }}
      >
        Sujith <span className="accent-word">S</span>
      </motion.h1>

      <motion.p className="hero-sub"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        Building <strong style={{color:'var(--accent)'}}>AI-powered</strong> solutions &amp;&nbsp;
        <strong style={{color:'var(--accent2)'}}>Fintech</strong> innovations. Passionate about turning ideas
        into real-world products.
      </motion.p>

      <motion.div className="hero-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.55 }}
      >
        <motion.a href="#projects" className="btn-primary"
          whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
        >
          <Layers size={15} /> View Projects
        </motion.a>
        <motion.a href="#contact" className="btn-ghost"
          whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
        >
          <Mail size={15} /> Get In Touch
        </motion.a>
        <motion.a href="https://www.linkedin.com/in/sujith-s-0b20892b5"
          target="_blank" rel="noopener" className="btn-ghost"
          whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
        >
          <LinkedInIcon size={15} /> LinkedIn
        </motion.a>
        <motion.a href="https://leetcode.com/u/sujith_8"
          target="_blank" rel="noopener" className="btn-ghost"
          whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
        >
          <Code2 size={15} /> LeetCode
        </motion.a>
      </motion.div>

      <div className="hero-scroll">
        <span className="scroll-text">Scroll</span>
        <div className="scroll-track" />
      </div>
    </section>
  )
}

/* ── ABOUT ───────────────────────────────────────────────────── */
function About() {
  return (
    <Section id="about">
      <motion.div className="section-header" variants={fadeUp}>
        <span className="section-label">Who I Am</span>
        <h2 className="section-title">About</h2>
        <div className="section-line" />
      </motion.div>

      <div className="about-grid">
        <motion.div className="card about-bio" variants={fadeUp}>
          <p>
            A creative and motivated individual with a strong interest in technology and innovation.
            Skilled in developing <strong>AI-based</strong> and <strong>finance-related</strong> projects
            with attention to detail and problem-solving ability.
          </p>
          <p>
            Passionate about learning, teamwork, and turning ideas into real-world solutions.
            Currently pursuing a Bachelor of Technology in <strong>Artificial Intelligence &amp; Data Science</strong> at SNS Institutions.
          </p>
          <div className="about-stats">
            {[['3+','Projects'],['7.68','CGPA'],['2027','Grad Year']].map(([v,k]) => (
              <div key={k}>
                <div className="stat-val">{v}</div>
                <div className="stat-key">{k}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="card about-contact" variants={stagger(0.1)}>
          <h4>Contact</h4>
          {[
            { icon: <Phone size={14}/>, label:'9361638461', href:'tel:9361638461' },
            { icon: <Mail size={14}/>, label:'sujithsiva189@gmail.com', href:'mailto:sujithsiva189@gmail.com' },
            { icon: <MapPin size={14}/>, label:'Vaniputhur, Sathyamangalam', href:null },
          ].map(({icon,label,href}) => (
            href
              ? <a key={label} href={href} className="contact-row">{icon}{label}</a>
              : <span key={label} className="contact-row">{icon}{label}</span>
          ))}
        </motion.div>

        <motion.div className="card about-lang" variants={stagger(0.2)}>
          <h4>Languages</h4>
          {[['English',92],['Tamil',100]].map(([l,w]) => (
            <div className="lang-row" key={l}>
              <span className="lang-label">{l}</span>
              <div className="lang-track">
                <motion.div className="lang-bar"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${w}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </Section>
  )
}

/* ── EDUCATION ───────────────────────────────────────────────── */
function Education() {
  const items = [
    { year:'2022 – 2023', degree:'SSLC', stream:null, inst:'Saratha Matric Hr Sec School, Gobi', badge:'84.5%' },
    { year:'2023 – 2027', degree:'Bachelor of Technology', stream:'Artificial Intelligence & Data Science', inst:'SNS Institutions', badge:'CGPA 7.68' },
  ]
  return (
    <Section id="education">
      <motion.div className="section-header" variants={fadeUp}>
        <span className="section-label">My Journey</span>
        <h2 className="section-title">Education</h2>
        <div className="section-line" />
      </motion.div>
      <div className="edu-list">
        {items.map((item, i) => (
          <motion.div key={item.year} className="card edu-card" variants={stagger(i * 0.12)}>
            <div className="edu-year">{item.year}</div>
            <div className="edu-degree">{item.degree}</div>
            {item.stream && <div className="edu-stream">{item.stream}</div>}
            <div className="edu-inst">{item.inst}</div>
            <span className="edu-badge">{item.badge}</span>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

/* ── SKILLS ──────────────────────────────────────────────────── */
function Skills() {
  const items = [
    { icon: <Terminal size={20}/>, name:'Python',           pct: 80 },
    { icon: <PenTool  size={20}/>, name:'Canva',            pct: 85 },
    { icon: <FileText size={20}/>, name:'MS Word',          pct: 90 },
    { icon: <Layers   size={20}/>, name:'Adobe Photoshop',  pct: 75 },
  ]
  return (
    <Section id="skills">
      <motion.div className="section-header" variants={fadeUp}>
        <span className="section-label">Expertise</span>
        <h2 className="section-title">Skills</h2>
        <div className="section-line" />
      </motion.div>
      <div className="skills-grid">
        {items.map((s,i) => (
          <motion.div key={s.name} className="card skill-card" variants={stagger(i * 0.1)}>
            <motion.div className="skill-icon-wrap"
              whileHover={{ scale: 1.12, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {s.icon}
            </motion.div>
            <div className="skill-info" style={{flex:1}}>
              <h3>{s.name}</h3>
              <div className="skill-track">
                <motion.div className="skill-fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 + i * 0.1 }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

/* ── PROJECTS ────────────────────────────────────────────────── */
function Projects() {
  const projects = [
    {
      icon: <Wallet size={22}/>,
      name:'Money Manager',
      domain:'Fintech',
      year:'2023 – 2024',
      desc:'Smart Spend is a personal finance management app that helps users track their income, expenses, and savings in a simple and organized way. Uses charts, AI suggestions, and reminders to help people stay within budget.',
      tags:['Python','AI','Finance','Charts'],
    },
    {
      icon: <ShieldCheck size={22}/>,
      name:'Money Transaction Security',
      domain:'Finance Security',
      year:'2024 – 2025',
      desc:'A system that ensures complete transaction security against phishing, data breaches, and identity theft in digital payments and online banking. Builds user trust through robust AI-driven threat detection.',
      tags:['Security','AI','Fintech','ML'],
    },
    {
      icon: <Film size={22}/>,
      name:'CINE AI',
      domain:'AI · NLP',
      year:'2025 – 2026',
      desc:'Cine AI is a creative and helpful app that makes it easy to discover and enjoy movies based on personal taste. AI suggestions are accurate and the design is simple — recommends movies by mood and shows where they\'re available to watch.',
      tags:['NLP','AI','Recommendation','Python'],
    },
  ]
  return (
    <Section id="projects">
      <motion.div className="section-header" variants={fadeUp}>
        <span className="section-label">What I Built</span>
        <h2 className="section-title">Projects</h2>
        <div className="section-line" />
      </motion.div>
      <div className="projects-list">
        {projects.map((p,i) => (
          <motion.div key={p.name} className="card project-card"
            variants={stagger(i * 0.12)}
            whileHover={{ borderColor:'rgba(167,139,250,0.25)' }}
          >
            <motion.div className="project-icon-wrap"
              whileHover={{ scale: 1.1, rotate: -5 }}
              transition={{ type:'spring', stiffness:300 }}
            >
              {p.icon}
            </motion.div>
            <div>
              <div className="project-meta">
                <span className="project-domain">{p.domain}</span>
                <span className="project-year">{p.year}</span>
              </div>
              <div className="project-name">{p.name}</div>
              <p className="project-desc">{p.desc}</p>
              <div className="project-tags">
                {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

/* ── CONTACT ─────────────────────────────────────────────────── */
function Contact() {
  const cards = [
    { icon:<Mail size={20}/>, label:'Email', value:'sujithsiva189@gmail.com', href:'mailto:sujithsiva189@gmail.com' },
    { icon:<Phone size={20}/>, label:'Phone', value:'9361638461', href:'tel:9361638461' },
    { icon:<LinkedInIcon size={20}/>, label:'LinkedIn', value:'sujith-s-0b20892b5', href:'https://www.linkedin.com/in/sujith-s-0b20892b5' },
    { icon:<Code2 size={20}/>, label:'LeetCode', value:'sujith_8', href:'https://leetcode.com/u/sujith_8' },
  ]
  return (
    <Section id="contact">
      <motion.div className="section-header" variants={fadeUp}>
        <span className="section-label">Let's Connect</span>
        <h2 className="section-title">Contact</h2>
        <div className="section-line" />
      </motion.div>
      <div className="contact-grid">
        {cards.map((c,i) => (
          <motion.a key={c.label} href={c.href}
            target={c.href.startsWith('http') ? '_blank' : undefined}
            rel="noopener"
            className="card contact-card"
            variants={stagger(i * 0.1)}
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}
          >
            <div className="c-icon">{c.icon}</div>
            <div>
              <div className="c-label">{c.label}</div>
              <div className="c-value">{c.value}</div>
            </div>
          </motion.a>
        ))}
      </div>
    </Section>
  )
}

/* ── FOOTER ──────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">Sujith<span>S</span></div>
      <p>Engineering Student · SNS Institutions · B.Tech AIDS</p>
      <p style={{marginTop:8}}>© 2025 Sujith S. All rights reserved.</p>
    </footer>
  )
}

/* ── APP ─────────────────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  )
}
