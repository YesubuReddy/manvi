import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Mail, Phone, ExternalLink, ChevronDown, Award, Briefcase, GraduationCap, Code2, Database, Layout } from 'lucide-react';
import './index.css';

const Github = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/-2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.38 5.44 5.44 0 0 0 19.34 1.3s-1.87-.6-6.14 2.2a12.08 12.08 0 0 0-6.4 0C2.53.7 1.3.7 1.3.7a5.44 5.44 0 0 0 .34 3.08A5.44 5.44 0 0 0 1.2 7.98c0 5.46 3.3 6.65 6.44 7A4.8 4.8 0 0 0 7 18v4"></path>
  </svg>
);

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="portfolio">
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>
      <motion.div
        className="progress-bar"
        style={{ scaleX, position: 'fixed', top: 0, left: 0, right: 0, height: '4px', background: 'var(--accent-gradient)', transformOrigin: '0%', zIndex: 2000 }}
      />
      
      <nav>
        <div className="container nav-content">
          <div className="logo font-bold text-xl" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>
            KM<span className="gradient-text">.</span>
          </div>
          <div className="nav-links">
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about'); }}>About</a>
            <a href="#experience" onClick={(e) => { e.preventDefault(); scrollTo('experience'); }}>Experience</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); scrollTo('projects'); }}>Projects</a>
            <a href="#education" onClick={(e) => { e.preventDefault(); scrollTo('education'); }}>Education</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section" id="hero">
        <div className="hero-glow"></div>
        <div className="container">
          <motion.div 
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h2 
              variants={fadeIn}
              style={{ color: 'var(--accent-color)', marginBottom: '1rem', fontWeight: 500 }}
            >
              Hi, I'm
            </motion.h2>
            <motion.h1 
              className="hero-title"
              variants={fadeIn}
            >
              Kotipalli Manvitha <br/>
              <span className="gradient-text">Lakshmi Sai</span>
            </motion.h1>
            <motion.p 
              className="hero-subtitle"
              variants={fadeIn}
            >
              Full Stack Developer specializing in Python & Modern Web Technologies.
              Passionate about building scalable applications and deep learning systems.
            </motion.p>
            <motion.div variants={fadeIn} className="hero-btns">
              <a href="#projects" className="btn btn-primary" onClick={(e) => { e.preventDefault(); scrollTo('projects'); }}>
                View Projects <ChevronDown size={20} />
              </a>
              <a href="mailto:manvithakotipalli07@gmail.com" className="btn btn-secondary">
                Contact Me
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="section" id="about">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            Career Objective
          </motion.h2>
          <div className="grid-2">
            <motion.div 
              className="glass-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
            >
              <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Code2 className="gradient-text" /> Personal Vision
              </h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Enthusiastic and quick-learning individual with a strong passion for software development. 
                I'm eager to take on new challenges and gain real-world experience that pushes me to grow both technically and personally. 
                I look forward to working with teams that share a vision for innovation and continuous improvement.
              </p>
            </motion.div>
            
            <motion.div 
              className="glass-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
            >
              <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Database className="gradient-text" /> Technical Arsenal
              </h3>
              <div style={{ marginBottom: '1rem' }}>
                <h4 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Languages</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                  {['Python', 'Java', 'SQL', 'JavaScript'].map(tech => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
              <div>
                <h4 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Web Technologies</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                  {['HTML', 'CSS', 'React', 'Flask'].map(tech => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience & Training */}
      <section className="section" id="experience" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <motion.h2 
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            Experience & Training
          </motion.h2>
          
          <div className="timeline">
            <motion.div 
              className="timeline-item"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <div className="timeline-dot"></div>
              <div className="glass-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>Python Full Stack Trainee</h3>
                    <h4 style={{ color: 'var(--accent-color)', fontWeight: 500, margin: '0.5rem 0' }}>Codegnan IT Solutions</h4>
                  </div>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', background: 'rgba(255,255,255,0.05)', padding: '0.3rem 0.8rem', borderRadius: '15px' }}>May 2025 – Nov 2025</span>
                </div>
                <ul style={{ marginTop: '1.5rem', paddingLeft: '1.2rem', color: 'var(--text-secondary)' }}>
                  <li style={{ marginBottom: '0.5rem' }}>Completed comprehensive hands-on training in full stack development using Python, HTML, CSS, JavaScript, and MySQL.</li>
                  <li style={{ marginBottom: '0.5rem' }}>Engaged in building dynamic web applications and RESTful APIs.</li>
                  <li>Worked on both frontend and backend modules, gaining practical experience in integrating user interfaces with backend logic and databases.</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section" id="projects">
        <div className="container">
          <motion.h2 
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            Featured Projects
          </motion.h2>
          
          <div className="grid-2">
            <motion.div 
              className="glass-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Lung Carcinoma Detection</h3>
                <p style={{ color: 'var(--accent-color)', fontSize: '0.9rem' }}>Deep Learning • Transfer Learning</p>
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                Developed a deep learning system to detect lung carcinoma by classifying biopsy images into Benign, Adenocarcinoma, or Squamous Cell Carcinoma. Output deployed via a web interface.
              </p>
              <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                <li style={{ marginBottom: '0.5rem' }}>Used EfficientNetB3, which improved accuracy to 98% compared to basic CNN models.</li>
                <li>Deployed the model using Streamlit for real-time image prediction.</li>
              </ul>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {['Python', 'TensorFlow', 'Keras', 'Scikit-learn', 'Streamlit'].map(tech => (
                  <span key={tech} className="tech-tag" style={{ border: 'none', background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)' }}>{tech}</span>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className="glass-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Notes Management System</h3>
                <p style={{ color: 'var(--accent-color)', fontSize: '0.9rem' }}>Web Application • CRUD</p>
              </div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                Developed a web-based Notes Management System to enable users to efficiently create, view, edit, update, and delete notes.
              </p>
              <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                <li style={{ marginBottom: '0.5rem' }}>Implemented full CRUD functionality.</li>
                <li>Secured database integration for reliable data storage and retrieval.</li>
              </ul>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {['Python', 'Flask', 'SQL', 'HTML/CSS'].map(tech => (
                  <span key={tech} className="tech-tag" style={{ border: 'none', background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)' }}>{tech}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="section" id="education" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <motion.h2 
            className="section-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            Education
          </motion.h2>
          
          <div className="timeline">
            <motion.div 
              className="timeline-item"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <div className="timeline-dot"></div>
              <div className="glass-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>Bachelor of Technology in Information Technology</h3>
                    <h4 style={{ color: 'var(--accent-color)', fontWeight: 500, margin: '0.5rem 0' }}>Swarnandhra College of Engineering and Technology</h4>
                  </div>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', background: 'rgba(255,255,255,0.05)', padding: '0.3rem 0.8rem', borderRadius: '15px' }}>Dec 2021 – April 2025</span>
                </div>
                <div style={{ marginTop: '1.5rem', color: 'var(--text-secondary)' }}>
                  <p style={{ marginBottom: '0.5rem' }}><strong>GPA:</strong> 8.07 / 10.0</p>
                  <p><strong>Coursework:</strong> Data Structures, DBMS, Artificial Intelligence.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="social-links">
            <a href="https://github.com/Manvitha-kotipalli" target="_blank" rel="noreferrer" className="social-icon">
              <Github size={24} />
            </a>
            <a href="mailto:manvithakotipalli07@gmail.com" className="social-icon">
              <Mail size={24} />
            </a>
            <a href="tel:+919143365555" className="social-icon">
              <Phone size={24} />
            </a>
          </div>
          <p style={{ fontSize: '0.9rem' }}>© {new Date().getFullYear()} Kotipalli Manvitha Lakshmi Sai. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
