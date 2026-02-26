import { motion, useScroll, useSpring } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Cpu, 
  Globe, 
  Layers, 
  ChevronRight,
  Terminal,
  Briefcase,
  User,
  MessageSquare,
  ArrowUpRight
} from "lucide-react";
import { useState, useEffect } from "react";

const PROJECTS = [
  {
    title: "AI Chatbot Platform",
    description: "A full-stack AI chatbot using Gemini API with real-time streaming and context-aware responses.",
    tech: ["React", "TypeScript", "Node.js", "Gemini API"],
    link: "#",
    github: "#",
    image: "https://picsum.photos/seed/ai-chat/800/600"
  },
  {
    title: "Fintech Dashboard",
    description: "Real-time monitoring tool for financial transactions with advanced data visualization and fraud detection.",
    tech: ["Next.js", "D3.js", "PostgreSQL", "Tailwind"],
    link: "#",
    github: "#",
    image: "https://picsum.photos/seed/fintech/800/600"
  },
  {
    title: "Cloud Infrastructure Tool",
    description: "A CLI tool for automating deployment workflows and managing multi-cloud environments.",
    tech: ["Go", "Docker", "AWS", "Kubernetes"],
    link: "#",
    github: "#",
    image: "https://picsum.photos/seed/cloud/800/600"
  },
  {
    title: "E-commerce Engine",
    description: "A high-performance headless e-commerce engine with multi-currency support and Stripe integration.",
    tech: ["React", "GraphQL", "Stripe", "Redis"],
    link: "#",
    github: "#",
    image: "https://picsum.photos/seed/shop/800/600"
  }
];

const EXPERIENCE = [
  {
    role: "Senior Software Engineer",
    company: "TechCorp",
    period: "2022 - Present",
    description: "Leading the development of core infrastructure services and mentoring junior engineers. Improved system reliability by 40% through automated testing and CI/CD pipelines."
  },
  {
    role: "Full-Stack Developer",
    company: "WebSolutions",
    period: "2020 - 2022",
    description: "Developed and maintained multiple client projects using React and Node.js. Optimized frontend performance, reducing initial load times by 50%."
  },
  {
    role: "Junior Developer",
    company: "StartUp Inc",
    period: "2018 - 2020",
    description: "Contributed to the development of a real-time collaboration tool. Gained expertise in modern web technologies and agile methodologies."
  }
];

const SKILLS = {
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  Backend: ["Node.js", "Express", "Python", "PostgreSQL", "Redis"],
  Cloud: ["AWS", "Docker", "Kubernetes", "Vercel", "CI/CD"],
  Tools: ["Git", "Jest", "Figma", "Postman", "Linux"]
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "experience", "projects", "skills", "contact"];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -100 && rect.top <= 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-bg-dark)]">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-blue-500 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold tracking-tighter flex items-center gap-2"
          >
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-mono">D</span>
            </div>
            <span className="hidden sm:block">Dennis Ufomadu</span>
          </motion.div>
          
          <div className="flex items-center gap-8">
            {["home", "about", "projects", "contact"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={`text-sm font-medium capitalize transition-colors ${
                  activeSection === item ? "text-blue-400" : "text-zinc-400 hover:text-white"
                }`}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex items-center justify-center section-padding relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
          
          <div className="max-w-4xl text-center z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono mb-6 border border-blue-500/20">
                SOFTWARE ENGINEER & FULL-STACK DEVELOPER
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8">
                Building the <span className="text-gradient">future</span> of the web.
              </h1>
              <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                I specialize in building high-performance, scalable applications with a focus on clean architecture and exceptional user experiences.
              </p>
              
              <div className="flex flex-wrap items-center justify-center gap-4">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#projects"
                  className="px-8 py-4 bg-blue-500 text-white rounded-full font-semibold flex items-center gap-2 shadow-lg shadow-blue-500/20"
                >
                  View My Work <ArrowUpRight size={18} />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#contact"
                  className="px-8 py-4 bg-white/5 text-white rounded-full font-semibold border border-white/10 hover:bg-white/10 transition-colors"
                >
                  Get In Touch
                </motion.a>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-zinc-500"
          >
            <ChevronRight className="rotate-90" />
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="section-padding bg-zinc-950/50">
          <div className="max-w-7xl mx-auto grid md:grid-map md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 text-blue-400 font-mono text-sm mb-4">
                <User size={16} />
                <span>ABOUT ME</span>
              </div>
              <h2 className="text-4xl font-bold mb-6">Passionate about code, driven by innovation.</h2>
              <div className="space-y-4 text-zinc-400 leading-relaxed">
                <p>
                  With over 6 years of experience in the tech industry, I've had the privilege of working with startups and established companies to build products that make a difference.
                </p>
                <p>
                  My journey began with a curiosity for how things work on the internet, which evolved into a career dedicated to mastering the full stack of web development.
                </p>
                <p>
                  I believe in writing code that is not only functional but also maintainable and elegant. I'm constantly learning new technologies to stay at the forefront of the industry.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-8 mt-10">
                <div>
                  <h4 className="text-3xl font-bold text-white mb-1">50+</h4>
                  <p className="text-sm text-zinc-500 uppercase tracking-wider">Projects Completed</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-white mb-1">6+</h4>
                  <p className="text-sm text-zinc-500 uppercase tracking-wider">Years Experience</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden border border-white/10 relative z-10">
                <img 
                  src="https://picsum.photos/seed/dennis/800/800" 
                  alt="Dennis Ufomadu" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-full h-full border-2 border-blue-500/30 rounded-2xl -z-0" />
            </motion.div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="section-padding">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center mb-16">
              <div className="flex items-center gap-2 text-blue-400 font-mono text-sm mb-4">
                <Briefcase size={16} />
                <span>EXPERIENCE</span>
              </div>
              <h2 className="text-4xl font-bold">My Career Journey</h2>
            </div>

            <div className="space-y-12">
              {EXPERIENCE.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-8 border-l border-white/10"
                >
                  <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 bg-blue-500 rounded-full" />
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      <p className="text-blue-400 font-medium">{exp.company}</p>
                    </div>
                    <span className="text-sm font-mono text-zinc-500 mt-2 md:mt-0">{exp.period}</span>
                  </div>
                  <p className="text-zinc-400 leading-relaxed">{exp.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section-padding bg-zinc-950/50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col items-center text-center mb-16">
              <div className="flex items-center gap-2 text-blue-400 font-mono text-sm mb-4">
                <Layers size={16} />
                <span>PROJECTS</span>
              </div>
              <h2 className="text-4xl font-bold">Featured Work</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {PROJECTS.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative bg-zinc-900 rounded-2xl overflow-hidden border border-white/5 hover:border-blue-500/30 transition-all duration-300"
                >
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                      <div className="flex gap-4">
                        <a href={project.github} className="text-zinc-400 hover:text-white transition-colors">
                          <Github size={20} />
                        </a>
                        <a href={project.link} className="text-zinc-400 hover:text-white transition-colors">
                          <ExternalLink size={20} />
                        </a>
                      </div>
                    </div>
                    <p className="text-zinc-400 mb-6 line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t, i) => (
                        <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-xs font-mono text-zinc-400 border border-white/10">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-16 text-center">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 text-white rounded-full font-semibold border border-white/10 hover:bg-white/10 transition-colors"
              >
                View More on GitHub <Github size={18} />
              </motion.a>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col items-center text-center mb-16">
              <div className="flex items-center gap-2 text-blue-400 font-mono text-sm mb-4">
                <Code2 size={16} />
                <span>SKILLS</span>
              </div>
              <h2 className="text-4xl font-bold">Technical Expertise</h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {Object.entries(SKILLS).map(([category, skills], index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-8 bg-zinc-900/50 rounded-2xl border border-white/5"
                >
                  <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                    {category === "Frontend" && <Globe size={18} className="text-blue-400" />}
                    {category === "Backend" && <Terminal size={18} className="text-emerald-400" />}
                    {category === "Cloud" && <Cpu size={18} className="text-purple-400" />}
                    {category === "Tools" && <Layers size={18} className="text-orange-400" />}
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span key={skill} className="px-3 py-1.5 bg-white/5 rounded-lg text-sm text-zinc-300 border border-white/5">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section-padding bg-zinc-950/50">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-2 text-blue-400 font-mono text-sm mb-4">
                  <MessageSquare size={16} />
                  <span>CONTACT</span>
                </div>
                <h2 className="text-4xl font-bold mb-6">Let's work together.</h2>
                <p className="text-zinc-400 mb-10 leading-relaxed">
                  I'm currently available for new opportunities and collaborations. If you have a project in mind or just want to say hi, feel free to reach out!
                </p>
                
                <div className="space-y-6">
                  <a href="mailto:hello@dennis.dev" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-blue-500/10 transition-colors border border-white/10 group-hover:border-blue-500/30">
                      <Mail className="text-zinc-400 group-hover:text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm text-zinc-500 uppercase tracking-wider">Email Me</p>
                      <p className="text-white font-medium">hello@dennis.dev</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-blue-500/10 transition-colors border border-white/10 group-hover:border-blue-500/30">
                      <Globe className="text-zinc-400 group-hover:text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm text-zinc-500 uppercase tracking-wider">Location</p>
                      <p className="text-white font-medium">Lagos, Nigeria / Remote</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 mt-10">
                  {[Github, Linkedin, Mail].map((Icon, i) => (
                    <motion.a
                      key={i}
                      whileHover={{ y: -5 }}
                      href="#"
                      className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center border border-white/10 hover:border-blue-500/30 text-zinc-400 hover:text-blue-400 transition-all"
                    >
                      <Icon size={20} />
                    </motion.a>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-8 bg-zinc-900 rounded-2xl border border-white/5"
              >
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-white"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-white"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Message</label>
                    <textarea 
                      rows={4}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-white resize-none"
                      placeholder="Your message here..."
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-blue-500 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/20"
                  >
                    Send Message
                  </motion.button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center">
        <div className="max-w-7xl mx-auto">
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} Dennis Ufomadu. Built with React, Tailwind & Motion.
          </p>
        </div>
      </footer>
    </div>
  );
}
