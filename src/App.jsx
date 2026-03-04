import { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

// Custom Cursor
function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const updatePosition = (e) => setPosition({ x: e.clientX, y: e.clientY })
    const handleMouseOver = (e) => {
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') {
        setIsHovering(true)
      } else {
        setIsHovering(false)
      }
    }
    window.addEventListener('mousemove', updatePosition)
    window.addEventListener('mouseover', handleMouseOver)
    return () => {
      window.removeEventListener('mousemove', updatePosition)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [])

  return (
    <motion.div
      className="fixed w-8 h-8 rounded-full border-2 border-accent-primary pointer-events-none z-[9999] mix-blend-difference"
      animate={{
        x: position.x - 16,
        y: position.y - 16,
        scale: isHovering ? 2 : 1
      }}
      transition={{ type: "spring", stiffness: 500, damping: 28 }}
    />
  )
}

// Animated Background
function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <div className="absolute top-0 -left-40 w-80 h-80 bg-accent-primary/10 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-accent-secondary/10 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-primary/5 rounded-full blur-[120px] animate-pulse"></div>
    </div>
  )
}

// Section Wrapper
function SectionWrapper({ children, id, className = "" }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  return (
    <motion.section
      ref={ref}
      id={id}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className={className}
    >
      {children}
    </motion.section>
  )
}

// Navbar
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 ${scrolled ? 'glass py-3' : 'py-5'}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold font-clash">
          <span className="gradient-text">PORTFOLIO</span>
        </a>
        
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-text-secondary hover:text-white transition-colors">
              {link.name}
            </a>
          ))}
        </div>

        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <div className="space-y-2">
            <span className={`block w-6 h-0.5 bg-white ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-white ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-white ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </div>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden glass mt-4 mx-4 rounded-xl p-4">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="block py-2 text-text-secondary" onClick={() => setMobileMenuOpen(false)}>
              {link.name}
            </a>
          ))}
        </div>
      )}
    </motion.nav>
  )
}

// Hero
function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 200])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <motion.div style={{ y, opacity }} className="text-center z-10 px-6">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6">
          <span className="inline-block px-4 py-2 glass rounded-full text-accent-primary text-sm font-medium uppercase">
            Welcome to my portfolio
          </span>
        </motion.div>
        
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-clash font-bold mb-6">
          I'm a <span className="gradient-text">Developer</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-text-secondary text-lg max-w-xl mx-auto mb-8">
          Crafting exceptional digital experiences with cutting-edge technologies.
        </motion.p>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex gap-4 justify-center">
          <a href="#projects" className="px-8 py-3 bg-gradient-to-r from-accent-primary to-accent-secondary rounded-full font-semibold">
            View My Work
          </a>
          <a href="#contact" className="px-8 py-3 rounded-full font-semibold border border-white/20 hover:border-accent-primary">
            Let's Talk
          </a>
        </motion.div>

      
      </motion.div>
    </section>
  )
}

// About
function About() {
  return (
    <SectionWrapper id="about" className="py-24 bg-bg-secondary/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-accent-primary text-sm uppercase">About Me</span>
          <h2 className="text-4xl font-clash font-bold mt-2">Transforming Ideas into <span className="gradient-text">Reality</span></h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/5] max-w-sm mx-auto">
              <div className="w-full h-full bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 rounded-2xl p-1">
                <img src="data:image/png;base64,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" alt="Profile" className="w-full h-full object-cover rounded-xl" />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-clash font-bold mb-4">Passionate <span className="gradient-text">Full Stack Developer</span></h3>
            <p className="text-text-secondary mb-4"> I specialize in creating responsive, user-friendly applications.</p>
            <p className="text-text-secondary mb-8">My approach combines technical expertise with creative thinking.</p>
            
            <div className="grid grid-cols-2 gap-4">
              {[{ icon: '💻', title: 'Clean Code' }, { icon: '⚡', title: 'Fast' }, { icon: '🎯', title: 'Pixel Perfect' }, { icon: '🔧', title: 'Modern' }].map((item) => (
                <div key={item.title} className="glass p-4 rounded-xl">
                  <div className="text-2xl">{item.icon}</div>
                  <div className="font-semibold">{item.title}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

// Skills
function Skills() {
  const skills = [
    {name: 'HTML' , level: 95},
    {name: 'CSS' , level: 95},
    { name: 'React', level: 95 },
    { name: 'JavaScript', level: 90 },
    { name: 'Tailwind', level: 92 },
    { name: 'Node.js', level: 85 },
    { name: 'Python', level: 80 },
    { name: 'Git', level: 90 }
  ]

  return (
    <SectionWrapper id="skills" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-accent-primary text-sm uppercase">My Expertise</span>
          <h2 className="text-4xl font-clash font-bold mt-2">Skills & <span className="gradient-text">Technologies</span></h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => (
            <motion.div key={skill.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass p-6 rounded-xl">
              <div className="flex justify-between mb-2">
                <span className="font-semibold">{skill.name}</span>
                <span className="text-accent-primary">{skill.level}%</span>
              </div>
              <div className="h-2 bg-bg-primary rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} transition={{ duration: 1 }} className="h-full bg-gradient-to-r from-accent-primary to-accent-secondary"></motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}

// Projects
function Projects() {
  const projects = [
    { title: 'E-Commerce Platform', desc: 'Full-featured online store', tags: ['React', 'Node.js'], img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600' },
    { title: 'Task Management', desc: 'Project management tool', tags: ['React', 'Firebase'], img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600' },
    { title: 'Social Dashboard', desc: 'Analytics dashboard', tags: ['React', 'D3.js'], img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600' },
    { title: 'Portfolio', desc: 'Beautiful portfolio', tags: ['React', 'Framer'], img: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600' },
    { title: 'Chat App', desc: 'Real-time messaging', tags: ['React', 'Socket.io'], img: 'data:image/jpeg;base64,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' },
    {title: "Pulse" , desc: 'Real time social media application' , tags: ['React' , 'Firebase'] , img: 'data:image/jpeg;base64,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'}
  ]

  return (
    <SectionWrapper id="projects" className="py-24 bg-bg-secondary/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-accent-primary text-sm uppercase">Portfolio</span>
          <h2 className="text-4xl font-clash font-bold mt-2">Featured <span className="gradient-text">Projects</span></h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div key={project.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass rounded-xl overflow-hidden group">
              <div className="h-48 overflow-hidden">
                <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <h3 className="font-clash font-bold mb-2">{project.title}</h3>
                <p className="text-text-secondary text-sm mb-3">{project.desc}</p>
                <div className="flex gap-2">
                  {(project.tags || []).map(tag => <span key={tag} className="text-xs px-2 py-1 bg-bg-primary rounded-full">{tag}</span>)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}

// Contact
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError('')
    try {
      const res = await fetch('https://formsubmit.co/ajax/sreeharis0022@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio Contact from ${form.name}`,
          _template: 'table',
          _captcha: 'false'
        })
      })

      if (!res.ok) {
        throw new Error('Unable to send message')
      }

      setSent(true)
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setSent(false), 3000)
    } catch (err) {
      setError('Message could not be sent. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <SectionWrapper id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-accent-primary text-sm uppercase">Get In Touch</span>
          <h2 className="text-4xl font-clash font-bold mt-2">Let's <span className="gradient-text">Collaborate</span></h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} className="glass rounded-2xl p-8">
            {sent ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary flex items-center justify-center text-2xl">✓</div>
                <h3 className="text-xl font-bold">Message Sent!</h3>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full px-4 py-3 bg-bg-primary border border-white/10 rounded-xl text-white" required />
                <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full px-4 py-3 bg-bg-primary border border-white/10 rounded-xl text-white" required />
                <textarea placeholder="Message" rows={4} value={form.message} onChange={e => setForm({...form, message: e.target.value})} className="w-full px-4 py-3 bg-bg-primary border border-white/10 rounded-xl text-white resize-none" required></textarea>
                {error && <p className="text-sm text-red-400">{error}</p>}
                <button disabled={sending} type="submit" className="w-full py-3 bg-gradient-to-r from-accent-primary to-accent-secondary rounded-xl font-semibold disabled:opacity-60 disabled:cursor-not-allowed">
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} className="flex flex-col justify-center">
            <h3 className="text-2xl font-clash font-bold mb-4">Let's <span className="gradient-text">Connect</span></h3>
            <p className="text-text-secondary mb-8">Feel free to reach out for collaborations!</p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[{ label: 'Email', value: 'sreeharis0022@gmail.com', icon: '📧' }, { label: 'Location', value: 'San Francisco', icon: '📍' }].map((item) => (
                <div key={item.label} className="glass p-4 rounded-xl">
                  <div className="text-2xl mb-1">{item.icon}</div>
                  <div className="text-text-secondary text-sm">{item.label}</div>
                  <div className="font-semibold">{item.value}</div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 justify-center">
              {['G', 'L', 'T', 'E'].map((letter, i) => (
                <a key={i} href="#" className="w-12 h-12 glass rounded-full flex items-center justify-center font-bold hover:text-accent-primary">{letter}</a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  )
}

// Footer
function Footer() {
  return (
    <footer className="py-8 bg-bg-secondary border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 text-center text-text-secondary">
        © {new Date().getFullYear()} <span className="gradient-text font-bold">Portfolio</span>. All rights reserved.
      </div>
    </footer>
  )
}

// Main App
function App() {
  return (
    <div className="min-h-screen bg-bg-primary text-white">
      <CustomCursor />
      <AnimatedBackground />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}

export default App

