import React, { useState } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const projects = [
    {
      title: "Taxonomy Selling Platform",
      description: "Production-ready e-commerce platform with secure payments and admin dashboard",
      tech: ["React", "Redux-Saga", "Spring Boot", "Microservices", "Stripe API", "AWS"],
      highlights: [
        "Full e-commerce system with cart, wishlist, and checkout",
        "Secure OAuth authentication (Google & LinkedIn)",
        "Admin dashboard for product & analytics management",
        "AWS deployment for high availability"
      ],
      image: "🛍️"
    },
    {
      title: "Browser Extensions",
      description: "Chrome & Edge extensions for automation and productivity enhancement",
      tech: ["React", "Spring Boot", "OAuth", "Microservices"],
      highlights: [
        "Google & Microsoft OAuth integration",
        "Data scraping and processing",
        "Automated task handling",
        "Cross-browser compatibility"
      ],
      image: "🔧"
    }
  ];

  const skills = {
    "Backend": ["Java", "Spring Boot", "Microservices Architecture", "REST APIs", "SQL", "MySQL"],
    "Frontend": ["React", "Redux-Saga", "JavaScript", "HTML", "CSS"],
    "Tools & Platforms": ["AWS EC2", "Stripe API", "OAuth", "Git", "Postman"],
    "Specializations": ["Full-Stack Development", "E-commerce Systems", "Payment Integration", "Scalable Architecture"]
  };

  return (
    <div style={{ backgroundColor: '#0f172a', color: 'white', minHeight: '100vh' }}>
      {/* Navigation */}
      <nav className="navbar navbar-dark sticky-top" style={{ backgroundColor: '#1e293b' }}>
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1" style={{ fontSize: '24px', fontWeight: 'bold', color: '#60a5fa' }}>
            Tanvir
          </span>
          <button 
            className="navbar-toggler" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'show' : ''}`}>
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#projects">Projects</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#skills">Skills</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-5" style={{ paddingTop: '80px', paddingBottom: '60px', textAlign: 'center' }}>
        <div className="container">
          <div style={{ fontSize: '80px', marginBottom: '30px' }}>👨‍💻</div>
          <h1 className="display-3 fw-bold mb-4">Full-Stack Java & React Developer</h1>
          <p className="lead text-secondary mb-5" style={{ maxWidth: '600px', margin: '0 auto 30px' }}>
            Building scalable, production-ready applications with React, Spring Boot, and Microservices. Experienced in e-commerce, payment integration, and cloud deployment.
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <a 
              href="https://linkedin.com/in/Mohammedtanvir" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary btn-lg"
            >
              Get In Touch
            </a>
            <a 
              href="https://github.com/Tanvirpirjada" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-outline-primary btn-lg"
            >
              View GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Experience Highlight */}
      <section className="py-5" style={{ backgroundColor: '#1e293b' }}>
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card bg-dark border-secondary h-100 p-4">
                <div style={{ fontSize: '40px', marginBottom: '15px' }}>🏢</div>
                <h5 className="card-title fw-bold">Current Role</h5>
                <p className="card-text text-secondary">Software Developer at RChilli Inc (June 2023 - Present)</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-dark border-secondary h-100 p-4">
                <div style={{ fontSize: '40px', marginBottom: '15px' }}>📊</div>
                <h5 className="card-title fw-bold">Problem Solving</h5>
                <p className="card-text text-secondary">200+ DSA challenges & 100+ LeetCode problems solved</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card bg-dark border-secondary h-100 p-4">
                <div style={{ fontSize: '40px', marginBottom: '15px' }}>🎖️</div>
                <h5 className="card-title fw-bold">Achievement</h5>
                <p className="card-text text-secondary">Ranked 13th in Geekster's DSA coding challenge</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-5">
        <div className="container">
          <h2 className="display-4 fw-bold text-center mb-5">Featured Projects</h2>
          <div className="row g-4">
            {projects.map((project, idx) => (
              <div key={idx} className="col-12">
                <div className="card bg-dark border-secondary p-4">
                  <div className="row g-4">
                    <div className="col-md-2 text-center">
                      <div style={{ fontSize: '80px' }}>{project.image}</div>
                    </div>
                    <div className="col-md-10">
                      <h3 className="fw-bold mb-3">{project.title}</h3>
                      <p className="text-secondary mb-4">{project.description}</p>
                      <div className="mb-4">
                        <h6 className="fw-bold text-info mb-3">Key Features:</h6>
                        <ul className="list-unstyled">
                          {project.highlights.map((h, i) => (
                            <li key={i} className="text-secondary mb-2">
                              → {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="d-flex flex-wrap gap-2">
                        {project.tech.map((t, i) => (
                          <span key={i} className="badge bg-primary">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-5" style={{ backgroundColor: '#1e293b' }}>
        <div className="container">
          <h2 className="display-4 fw-bold text-center mb-5">Skills & Expertise</h2>
          <div className="row g-4">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="col-md-6">
                <div className="card bg-dark border-secondary p-4">
                  <h5 className="fw-bold text-info mb-4">{category}</h5>
                  <div className="d-flex flex-wrap gap-2">
                    {items.map((skill, idx) => (
                      <span 
                        key={idx} 
                        className="badge bg-secondary text-dark"
                        style={{ padding: '8px 12px', fontSize: '14px' }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-5">
        <div className="container">
          <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
            <h2 className="display-4 fw-bold mb-4">Ready to Work Together?</h2>
            <p className="text-secondary mb-5">
              I'm available for freelance projects, full-time roles, and consulting work. Let's discuss your next project.
            </p>
            <div className="d-flex gap-3 justify-content-center flex-wrap">
              <a 
                href="mailto:tanvirpirjada92@gmail.com" 
                className="btn btn-primary btn-lg d-inline-flex align-items-center gap-2"
              >
                <Mail size={20} /> Email Me
              </a>
              <a 
                href="https://github.com/Tanvirpirjada" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-outline-primary btn-lg d-inline-flex align-items-center gap-2"
              >
                <Github size={20} /> GitHub
              </a>
              <a 
                href="https://linkedin.com/in/Mohammedtanvir" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-outline-primary btn-lg d-inline-flex align-items-center gap-2"
              >
                <Linkedin size={20} /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-top border-secondary py-4" style={{ backgroundColor: '#1e293b' }}>
        <div className="container text-center text-secondary">
          <p>Mohammed Tanvir © 2025 | Full-Stack Developer</p>
        </div>
      </footer>
    </div>
  );
}