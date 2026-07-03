import React, { useState, useEffect, useRef, useCallback } from 'react';
import profileImg from './assets/Profile.jpeg';
import './index.css';

// ----------------------------------------------------
// DATA
// ----------------------------------------------------
const NAV_ITEMS = ['about', 'skills', 'projects', 'certifications', 'experience', 'contact'];

const ROLES = ['Full-Stack Developer', 'React & Node Engineer', 'IoT & AI Builder', 'CS Undergrad'];

const skillsData = {
  languages: [
    { name: 'Java', icon: 'fa-brands fa-java' },
    { name: 'C', icon: 'fa-solid fa-code' },
    { name: 'C++', icon: 'fa-solid fa-code' },
    {name: 'Python', icon: 'fa-brands fa-python' }
  ],
  frontend: [
    { name: 'React.js', icon: 'fa-brands fa-react' },
    { name: 'JavaScript (ES6+)', icon: 'fa-brands fa-js' },
    { name: 'HTML5', icon: 'fa-brands fa-html5' },
    { name: 'CSS3', icon: 'fa-brands fa-css3-alt' },
  ],
  backend: [
    { name: 'Node.js', icon: 'fa-brands fa-node-js' },
    { name: 'MySQL', icon: 'fa-solid fa-database' },
    { name: 'MongoDB', icon: 'fa-solid fa-leaf' },
  ],
  tools: [
    { name: 'VS Code', icon: 'fa-solid fa-laptop-code' },
    {name: 'Figma', icon: 'fa-brands fa-figma' },
    { name: 'Git', icon: 'fa-brands fa-git-alt' },
    { name: 'GitHub', icon: 'fa-brands fa-github' },
    {name:'NetBeans', icon: 'fa-brands fa-java'},
    {name: 'Android Studio', icon: 'fa-brands fa-android'},
    { name: 'OOP & DBMS', icon: 'fa-solid fa-gears' },
  ],
};

const SKILL_TAB_ICON = {
  languages: 'fa-code',
  frontend: 'fa-laptop-code',
  backend: 'fa-server',
  tools: 'fa-gears',
};

const projectsData = [
  {
    tags: ['IoT', 'ML', 'Agentic AI'],
    title: 'CRIS — Crop Rotation Intelligence System',
    desc: 'IoT-based real-time soil monitoring paired with ML models that recommend optimal crop rotation for better yield.',
  },
  {
    tags: ['IoT', 'Patent Pending'],
    title: 'AI-Enabled Smart Safety Vest',
    desc: 'Wearable IoT system with onboard sensors for real-time hazard detection and automated emergency alerts.',
  },
  {
    tags: ['React.js', 'Node.js', 'MySQL'],
    title: 'Grocery Store Web Application',
    desc: 'Full-stack e-commerce app with dynamic product listings, a persistent cart, and custom REST API integrations.',
  },
  {
    tags: ['Java', 'JDBC', 'MySQL'],
    title: 'Employee Management System',
    desc: 'Desktop application for managing corporate employee records with secure, structured database connectivity.',
  },
];

const certsData = [
  {
    icon: 'fa-solid fa-atom',
    color: 'gold',
    title: 'Human-Computer Interaction — Elite, Top 1%',
    issuer: 'NPTEL (IIT Delhi / IIT Madras) · 100% Score · Apr 2026',
  },
  {
    icon: 'fa-brands fa-java',
    color: 'orange',
    title: 'Java Foundations',
    issuer: 'Oracle Academy × Francis Xavier Engineering College · Apr 2026',
  },
  {
    icon: 'fa-solid fa-terminal',
    color: 'amber',
    title: 'Claude Code 101',
    issuer: 'Anthropic · 2026',
  },
  {
    icon: 'fa-solid fa-leaf',
    color: 'green',
    title: 'MongoDB Basics for Students',
    issuer: 'MongoDB Academy · July 2025',
  },
  {
    icon: 'fa-solid fa-network-wired',
    color: 'blue',
    title: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy · June 2025',
  },
  {
    icon: 'fa-solid fa-globe',
    color: 'mint',
    title: 'Frontend Web Development',
    issuer: 'Infosmite · July 2024',
  },
  {
    icon: 'fa-brands fa-java',
    color: 'orange',
    title: 'OOPs in Java',
    issuer: 'Great Learning · November 2024',
  },
];

const internships = [
  {
    role: 'Web Development Intern',
    company: 'Cognifyz Technologies',
    period: 'Jun 2025 – Jul 2025',
    desc: 'Built dynamic, responsive web layouts and optimized front-end assets for cross-device performance.',
  },
  {
    role: 'Java Programming Intern',
    company: 'Infosmite, Tirunelveli',
    period: 'Dec 2024 – Jan 2025',
    desc: 'Applied core OOP principles to production-style IDE workflows and hands-on coding exercises.',
  },
];

const leadershipData = [
  {
    role: 'Official Reporter',
    company: 'FXEC Coding Club',
    period: 'Active Tenure',
    desc: 'Covered and documented coding contests, hackathons, and bootcamps to keep peers in the loop.',
  },
  {
    role: 'Volunteer Coordinator',
    company: 'Mega Job Fair',
    period: 'Event Deployment',
    desc: 'Coordinated candidate flow and employer onboarding for a fair serving thousands of attendees.',
  },
];

const achievements = [
  {
    icon: 'fa-solid fa-trophy',
    color: 'gold',
    text: <><strong>1st Place</strong> — Technical Paper Presentation, EXCENTRA'24 (GCE, Tirunelveli)</>,
  },
  
  {
    icon: 'fa-solid fa-lightbulb',
    color: 'mint',
    text: 'Exhibited innovative hardware at AATRAL 2025 Mega Project Expo',
  },
];

const contactLinks = [
  { icon: 'fa-brands fa-linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/arockiasaranya14' },
  { icon: 'fa-brands fa-github', label: 'GitHub', href: 'https://github.com/arockiasaranya-13' },
  { icon: 'fa-solid fa-terminal', label: 'LeetCode', href: 'https://leetcode.com/u/arockiasaranya13/' },
  { icon: 'fa-solid fa-code', label: 'Skillrack', href: 'https://www.skillrack.com/faces/resume.xhtml?id=528285&key=arockiasaranya@13' },
];

// ----------------------------------------------------
// HOOKS
// ----------------------------------------------------

// Typewriter effect cycling through a list of role strings.
function useTypewriter(words, { typingSpeed = 70, deletingSpeed = 40, pause = 1400 } = {}) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    } else {
      timeout = setTimeout(() => {
        setText((t) => (deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)));
      }, deleting ? deletingSpeed : typingSpeed);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typingSpeed, deletingSpeed, pause]);

  return text;
}

// Adds 'in-view' class to any element with data-reveal once it scrolls into the viewport.
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ----------------------------------------------------
// SMALL PRESENTATIONAL PIECES
// ----------------------------------------------------

function Eyebrow({ index, label }) {
  return <p className="eyebrow">{`// ${index} — ${label}`}</p>;
}

function SectionHeading({ index, label, title, align }) {
  return (
    <div className={`section-heading ${align === 'left' ? 'left-align' : ''}`}>
      <Eyebrow index={index} label={label} />
      <h2 className="section-title">{title}</h2>
    </div>
  );
}

// ----------------------------------------------------
// APP
// ----------------------------------------------------
export default function App() {
  const [activeCategory, setActiveCategory] = useState('languages');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const typedRole = useTypewriter(ROLES);
  useScrollReveal();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  return (
    <>
      {/* ---------- NAVBAR ---------- */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <a href="#about" className="logo">
          <span className="logo-bracket">AS</span>
        </a>

        <ul className="nav-links">
          {NAV_ITEMS.map((item) => (
            <li key={item}>
              <a href={`#${item}`}>{item.charAt(0).toUpperCase() + item.slice(1)}</a>
            </li>
          ))}
        </ul>

        <button
          className={`menu-toggle ${isMenuOpen ? 'open' : ''}`}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((o) => !o)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

     {/* Mobile Menu Overlay */}
<div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
  {/* Close Button in Top Right */}
  <button 
    className="menu-close-btn" 
    onClick={() => setIsMenuOpen(false)}
    aria-label="Close menu"
  >
    ✕
  </button>

  {/* Your Mobile Nav Links */}
  <nav className="mobile-nav-links">
    <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
    <a href="#skills" onClick={() => setIsMenuOpen(false)}>Skills</a>
    <a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
    <a href="#certifications" onClick={() => setIsMenuOpen(false)}>Certifications</a>
    <a href="#experience" onClick={() => setIsMenuOpen(false)}>Experience</a>
    <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
  </nav>
</div>
{/* ---------- HERO ---------- */}
      <header id="about" className="hero-section">
        <div className="hero-container">
          <div className="hero-text" data-reveal>
            <span className="badge">
              <span className="badge-dot"></span>Aspiring Software Engineer
            </span>
            <h1>
              Hi, I'm <span className="highlight">Arockia Saranya M</span>
            </h1>
            <p className="hero-role">
              <span className="typed-text">{typedRole}</span>
              <span className="cursor">|</span>
            </p>
            <p className="hero-desc">
              Computer Science &amp; Engineering student specializing in full-stack web development and
              scalable application architecture — comfortable across React.js, Node.js, JavaScript (ES6+)
              and MySQL, with strong fundamentals in Java and OOP. I like turning production-ready ideas
              into real software, from enterprise databases to IoT/AI hardware integrations.
            </p>
            <div className="cta-buttons">
              <a href="#contact" className="btn primary-btn">Let's Connect</a>
              <a href="#projects" className="btn secondary-btn">View My Work</a>
            </div>
          </div>

          <div className="hero-image" data-reveal>
            <div className="image-border">
              <img
                src={profileImg}
                alt="Arockia Saranya M"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/320'; }}
              />
              </div>
            </div>
          </div>
      </header>

      {/* ---------- SKILLS ---------- */}
      <section id="skills" className="section">
        <SectionHeading index="01" label="technical_stack" title="Technical Expertise" />

        <div className="interactive-skills-box" data-reveal>
          <div className="skills-tabs-sidebar">
            {Object.keys(skillsData).map((category) => (
              <button
                key={category}
                className={`skill-tab ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                <i className={`fa-solid ${SKILL_TAB_ICON[category]}`}></i>
                {' ' + category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          <div className="skills-display-panel">
            <div className="tags-wrapper">
              {skillsData[activeCategory].map((skill, index) => (
                <div
                  key={skill.name}
                  className="skill-tag-badge animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <i className={skill.icon}></i>
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- PROJECTS ---------- */}
      <section id="projects" className="section dark-bg">
        <SectionHeading index="02" label="featured_builds" title="Featured Projects" />

        <div className="projects-grid">
          {projectsData.map((proj, i) => (
            <div className="project-card" key={i} data-reveal style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className="project-tags">
                {proj.tags.map((t) => <span key={t}>#{t.replace(/\s+/g, '')}</span>)}
              </div>
              <h3>{proj.title}</h3>
              <p>{proj.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- CERTIFICATIONS ---------- */}
      <section id="certifications" className="section">
        <SectionHeading index="03" label="credentials" title="Certifications &amp; Achievements" />

        <div className="certifications-grid">
          {certsData.map((cert, i) => (
            <div className="cert-card" key={i} data-reveal style={{ transitionDelay: `${i * 0.06}s` }}>
              <div className={`cert-icon icon-${cert.color}`}>
                <i className={cert.icon}></i>
              </div>
              <div>
                <h4>{cert.title}</h4>
                <p className="issuer">{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="achievements-panel" data-reveal>
          <h3 className="achievements-heading">Achievements</h3>
          <ul className="achievements-list">
            {achievements.map((a, i) => (
              <li key={i}>
                <i className={`${a.icon} text-${a.color}`}></i>
                <span>{a.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- EXPERIENCE & LEADERSHIP ---------- */}
      <section id="experience" className="section dark-bg">
        <div className="two-column-grid">
          <div data-reveal>
            <SectionHeading index="04" label="experience" title="Professional Experience" align="left" />
            <div className="timeline">
              {internships.map((intern, i) => (
                <div className="timeline-item" key={i}>
                  <h4>{intern.role}</h4>
                  <p className="company">{intern.company} · {intern.period}</p>
                  <p>{intern.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div data-reveal>
            <SectionHeading index="05" label="leadership" title="Leadership &amp; Volunteering" align="left" />
            <div className="timeline">
              {leadershipData.map((lead, i) => (
                <div className="timeline-item" key={i}>
                  <h4>{lead.role}</h4>
                  <p className="company">{lead.company} · {lead.period}</p>
                  <p>{lead.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CONTACT / FOOTER ---------- */}
      <footer id="contact" className="footer">
        <div data-reveal>
          <Eyebrow index="06" label="lets_connect" />
          <h2>Get In Touch</h2>
          <p>Open for Software Engineering opportunities and collaborative engineering projects.</p>

          <div className="contact-links">
            {contactLinks.map((link) => (
              <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <i className={link.icon}></i> {link.label}
              </a>
            ))}
          </div>

          <p className="credits">© 2026 Arockia Saranya M. Built line by line.</p>
        </div>
      </footer>
    </>
  );
}