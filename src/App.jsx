
import { motion } from 'motion/react'
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Code2,
  Database,
  Server,
  Terminal,
  Layers3,
  ShieldCheck,
  BrainCircuit,
  FileDown,
  ExternalLink,
} from 'lucide-react'
import './App.css'

const skillGroups = [
  {
    title: 'Programming Languages',
    icon: Code2,
    skills: ['Java', 'JavaScript', 'C'],
  },
  {
    title: 'Frontend Development',
    icon: Layers3,
    skills: ['HTML', 'CSS', 'React'],
  },
  {
    title: 'Backend Development',
    icon: Server,
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO'],
  },
  {
    title: 'Databases & Tools',
    icon: Database,
    skills: ['MongoDB', 'MySQL', 'Git', 'GitHub'],
  },
]

const certifications = [
  {
    title: 'Learn Java Programming',
    issuer: 'Udemy',
    date: 'October 12, 2025',
    description:
      'Course covering Java programming fundamentals, object-oriented programming, and core concepts of Java development.',
    icon: Terminal,
    credential: 'UC-1410cecd-9923-4994-82a5-3a046066150b',
    link: 'https://www.udemy.com/certificate/UC-1410cecd-9923-4994-82a5-3a046066150b/',
    linkText: 'Verify certificate',
  },
  {
    title: 'AI For Everyone',
    issuer: 'DeepLearning.AI · Coursera',
    date: 'October 28, 2025',
    description:
      'An introduction to AI concepts, applications and their impact on business and society.',
    icon: BrainCircuit,
    credential: 'OI9VOS07IU29',
    link: 'https://coursera.org/verify/OI9VOS07IU29',
    linkText: 'Verify certificate',
  },
  {
    title: 'Cybersecurity Foundation',
    issuer: 'Palo Alto Networks Academy',
    date: 'November 19, 2025',
    description:
      'Foundational learning in cybersecurity concepts and security awareness.',
    icon: ShieldCheck,
    credential: 'GJtjJ8ad2u',
    link:
      'https://paloaltonetworksacademy.net/mod/customcert/verify_certificate.php',
    linkText: 'Verification portal',
  },
  {
    title: 'Basics of Linux Operating System',
    issuer: 'VOIS',
    date: 'August 19, 2026',
    description:
      'Certificate of completion covering the fundamentals of the Linux operating system.',
    icon: Terminal,
    credential: 'VFLMS26_168105',
    link: 'https://voisfortech.com/certificate-verification/VFLMS26_168105/283/',
    linkText: 'Verify certificate',
  },
]

const projectFeatures = [
  'Private conversations',
  'Group messaging',
  'Real-time communication',
  'User authentication',
]

const vingoFeatures = [
  'Multi-role application workflow',
  'Food ordering management',
  'Restaurant management',
  'Delivery management',
]

function App() {
  return (
    <main>
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="brand">
          U<span>.</span>C<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#certifications">Certificates</a>
        </div>

        <div className="nav-actions">
          

          <a href="#contact" className="nav-contact">
            Contact <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero container" id="home">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="eyebrow">
            <span className="status-dot" />
            B.TECH IT STUDENT · ASPIRING SOFTWARE DEVELOPER
          </div>

          <h1>
            Utkarsh Chaubey<span className="hero-period">.</span>
          </h1>

          <h2 className="hero-role">
            Building applications.
            <br />
            <span>Learning how they work.</span>
          </h2>

          <p className="hero-description">
            I'm Utkarsh, an engineering student interested in
            software development, backend engineering and
            building practical applications.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              EXPLORE PROJECTS <ArrowUpRight size={16} />
            </a>

            <a href="/resume.pdf" className="secondary-button" download>
              DOWNLOAD RESUME <FileDown size={16} />
            </a>
          </div>
        </motion.div>

        <div className="hero-meta">
          <span>PORTFOLIO / 2026</span>
          <span>BASED IN INDIA</span>
          <a href="#about">
            SCROLL TO EXPLORE <ArrowDown size={13} />
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section-border about-section" id="about">
        <div className="container">
          <div className="section-heading">
            <div className="section-label">
              <Code2 size={18} />
              <span>01 / ABOUT ME</span>
            </div>
            <p>A LITTLE INTRODUCTION</p>
          </div>

          <div className="about-layout">
            <h2>
              Curious about
              <br />
              <span>how software works.</span>
            </h2>

            <div className="about-copy">
              <p>
                I'm Utkarsh Chaubey, a B.Tech engineering student
                at G.L. Bajaj Institute of Technology and
                Management, interested in software development
                and problem-solving.
              </p>

              <p>
                I have worked on full-stack web development
                projects and enjoy exploring application
                architecture, databases, APIs and real-time
                communication.
              </p>

              <p>
                Currently, I'm strengthening my programming
                fundamentals and working towards becoming a
                capable software developer.
              </p>

              <a href="#contact" className="text-link">
                LET'S CONNECT <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section-border skills-section" id="skills">
        <div className="container">
          <div className="section-heading">
            <div className="section-label">
              <Layers3 size={18} />
              <span>02 / TECHNICAL SKILLS</span>
            </div>
            <p>TECHNOLOGIES & TOOLS</p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group, index) => {
              const Icon = group.icon

              return (
                <article className="skill-card" key={group.title}>
                  <div className="skill-card-top">
                    <span>0{index + 1}</span>
                    <Icon size={20} />
                  </div>

                  <h3>{group.title}</h3>

                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section-border projects-section" id="projects">
        <div className="container">
          <div className="section-heading">
            <div className="section-label">
              <Terminal size={18} />
              <span>03 / FEATURED PROJECTS</span>
            </div>
            <p>SELECTED WORK</p>
          </div>

          {/* PROJECT 001 - BLACKCOFFEE */}
          <article className="project-card">
            <div className="project-top">
              <span>PROJECT / 001</span>
              <span>FULL-STACK WEB APPLICATION</span>
            </div>

            <div className="project-title-row">
              <div>
                <h2>BlackCoffee<span>.</span></h2>
                <p className="project-subtitle">
                  Real-time chat application
                </p>
              </div>

              <a
                href="https://blackcoffee-w47a.onrender.com"
                target="_blank"
                rel="noreferrer"
                className="project-open"
                aria-label="Open BlackCoffee live application"
              >
                <ExternalLink size={21} />
              </a>
            </div>

            <p className="project-description">
              BlackCoffee is a full-stack messaging application
              that supports private conversations and group
              messaging. It uses Socket.IO for real-time
              communication between users.
            </p>

            <h3 className="feature-heading">KEY FEATURES</h3>

            <div className="feature-list">
              {projectFeatures.map((feature) => (
                <div className="feature-item" key={feature}>
                  <span className="feature-dot" />
                  {feature}
                </div>
              ))}
            </div>

            <div className="project-tags">
              {[
                'React',
                'Node.js',
                'Express.js',
                'MongoDB',
                'Socket.IO',
                'JavaScript',
              ].map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="project-footer">
              <span>MY FULL-STACK PROJECT</span>

              <div className="project-links">
                <a
                  href="https://github.com/hello-utkarshc/BlackCoffee"
                  target="_blank"
                  rel="noreferrer"
                >
                  SOURCE CODE <ArrowUpRight size={15} />
                </a>

                <a
                  href="https://blackcoffee-w47a.onrender.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  LIVE DEMO <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </article>

          {/* PROJECT 002 - VINGO */}
          <article className="project-card">
            <div className="project-top">
              <span>PROJECT / 002</span>
              <span>FULL-STACK WEB APPLICATION</span>
            </div>

            <div className="project-title-row">
              <div>
                <h2>VINGO<span>.</span></h2>
                <p className="project-subtitle">
                  Food delivery management platform
                </p>
              </div>
            </div>

            <p className="project-description">
              VINGO is a multi-role food delivery management
              platform built using the MERN stack. Developed
              as a team project, it brings food ordering and
              delivery-related operations together in one
              application.
            </p>

            <h3 className="feature-heading">CORE MODULES</h3>

            <div className="feature-list">
              {vingoFeatures.map((feature) => (
                <div className="feature-item" key={feature}>
                  <span className="feature-dot" />
                  {feature}
                </div>
              ))}
            </div>

            <div className="project-tags">
              {[
                'MongoDB',
                'Express.js',
                'React',
                'Node.js',
                'JavaScript',
              ].map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="project-footer">
              <span>TEAM PROJECT · 2 MEMBERS</span>
              <span>MERN STACK</span>
            </div>
          </article>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section
        className="section-border certifications-section"
        id="certifications"
      >
        <div className="container">
          <div className="section-heading">
            <div className="section-label">
              <ShieldCheck size={18} />
              <span>04 / CERTIFICATIONS</span>
            </div>
            <p>COURSES & WORKSHOPS</p>
          </div>

          <div className="cert-grid">
            {certifications.map((cert, index) => {
              const Icon = cert.icon

              return (
                <article className="cert-card" key={cert.title}>
                  <div className="cert-card-top">
                    <span>0{index + 1}</span>
                    <Icon size={22} />
                  </div>

                  <h3>{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <p className="cert-description">
                    {cert.description}
                  </p>

                  <div className="cert-meta">
                    <span>{cert.date}</span>
                    <span>ID: {cert.credential}</span>
                  </div>

                  {cert.link && (
                    <a
                      className="cert-link"
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {cert.linkText} <ArrowUpRight size={15} />
                    </a>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section-border contact-section" id="contact">
        <div className="container">
          <div className="section-heading">
            <div className="section-label">
              <Mail size={18} />
              <span>05 / CONTACT</span>
            </div>
            <p>GET IN TOUCH</p>
          </div>

          <div className="contact-layout">
            <div>
              <h2>
                Let's build
                <br />
                <span>something useful.</span>
              </h2>

              <p className="contact-description">
                Open to meaningful conversations,
                collaborations and opportunities.
              </p>

              <a
                href="mailto:hello.utkarshc@gmail.com"
                className="primary-button contact-button"
              >
                EMAIL ME <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="contact-links">
              <a href="mailto:hello.utkarshc@gmail.com">
                <span>EMAIL</span>
                <strong>hello.utkarshc@gmail.com</strong>
                <ArrowUpRight size={17} />
              </a>

              <a
                href="https://www.linkedin.com/in/utkarshchaubey/"
                target="_blank"
                rel="noreferrer"
              >
                <span>LINKEDIN</span>
                <strong>Connect with me</strong>
                <ArrowUpRight size={17} />
              </a>

              <a
                href="https://github.com/hello-utkarshc"
                target="_blank"
                rel="noreferrer"
              >
                <span>GITHUB</span>
                <strong>View my repositories</strong>
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-content">
          <a href="#home" className="footer-brand">
            UTKARSH<span>.</span>
          </a>
          
          <span>© 2026</span>
        </div>
      </footer>
    </main>
  )
}

export default App
