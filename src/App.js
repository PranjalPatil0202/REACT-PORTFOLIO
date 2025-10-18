import React, { useEffect } from "react";

import './App.css';

function App() {
  useEffect(() => {
    // Animation observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.3 }
    );

    document.querySelectorAll(".heading").forEach((h2) => {
      observer.observe(h2);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Header */}
      <header>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#academics">Academics</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Home */}
      <section id="home" className="section">
        <div className="container">
          <img src="profile.jpg" alt="Profile" className="profile-pic" />
          <h1>Pranjal Nandu Patil</h1>
          <p className="intro">
            Aspiring Software Engineer | Web Developer | Tech Enthusiast
          </p>
          <a href="#contact" className="btn">
            Get in Touch
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <div className="container">
          <h2 className="heading">About Me</h2>
          <p className="intro">
            Hi, I’m Pranjal — a passionate developer who enjoys solving problems
            with technology. I specialize in full-stack web development and
            software engineering, with hands-on experience in Python, Java, and
            modern web technologies.
          </p>
          <p className="intro">
            Besides coding, I love exploring new tech trends, reading about AI
            innovations, and contributing to open-source projects. I believe in
            continuous learning and building solutions that make a difference.
          </p>
          <p className="intro">
            Hobbies: Chess, Gaming, Travelling, Music, and Blogging about tech.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <div className="container">
          <h2 className="heading">Skills</h2>
          <div className="skills-container">
            <div className="skill">
              <i className="fab fa-html5"></i> HTML
            </div>
            <div className="skill">
              <i className="fab fa-css3-alt"></i> CSS
            </div>
            <div className="skill">
              <i className="fab fa-js"></i> JavaScript
            </div>
            <div className="skill">
              <i className="fab fa-python"></i> Python
            </div>
            <div className="skill">
              <i className="fab fa-java"></i> Java
            </div>
            <div className="skill">
              <i className="fas fa-database"></i> MySQL
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <div className="container">
          <h2 className="heading">Projects</h2>
          <div className="projects-container">
            <div className="project">
              <h3>
                <i className="fas fa-chess"></i> RTS Chess Game
              </h3>
              <p>
                A real-time strategy chess game built in Java with database
                integration for match history.
              </p>
            </div>
            <div className="project">
              <h3>
                <i className="fas fa-shopping-cart"></i> Smart Cart System
              </h3>
              <p>
                Arduino-based smart cart with RFID for automatic billing and
                user-friendly shopping.
              </p>
            </div>
            <div className="project">
              <h3>
                <i className="fas fa-headphones"></i> Speech-to-Text App
              </h3>
              <p>
                Python-based speech-to-text system with advanced features and
                accurate transcription.
              </p>
            </div>
            <div className="project">
              <h3>
                <i className="fas fa-globe"></i> Portfolio Website
              </h3>
              <p>
                A personal responsive portfolio built with HTML, CSS, and
                JavaScript.
              </p>
            </div>
            <div className="project">
              <h3>
                <i className="fas fa-database"></i> Customer Churn Predictor
              </h3>
              <p>
                Flask web app using machine learning to predict customer churn
                with real-world datasets.
              </p>
            </div>
            <div className="project">
              <h3>
                <i className="fas fa-robot"></i> AI Chatbot
              </h3>
              <p>
                Python-based AI chatbot capable of understanding user queries
                and providing intelligent responses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Academics */}
      <section id="academics" className="section">
        <div className="container">
          <h2 className="heading">Academics</h2>
          <div className="academics-container">
            <p>
              <strong>10th Grade:</strong> S.B. Patil Public School
            </p>
            <p>Score: 88%</p>
            <hr />
            <p>
              <strong>12th Grade:</strong> S.B. Patil College of Science and
              Commerce
            </p>
            <p>Score: 73%</p>
            <hr />
            <p>
              <strong>Undergraduation:</strong> Pimpri Chinchwad University
            </p>
            <p>First Year CGPA: 8.9</p>
            <p>Second Year CGPA: 9.05</p>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="section">
        <div className="container">
          <h2 className="heading">Certifications</h2>
          <div className="certifications-container">
            <div className="certification">
              <h3>Blockchain Specialization</h3>
              <p>
                Completed a full blockchain course including smart contracts and
                DApps.
              </p>
            </div>
            <div className="certification">
              <h3>Web Development Bootcamp</h3>
              <p>
                Hands-on training on full-stack development (HTML, CSS, JS,
                Flask, Django).
              </p>
            </div>
            <div className="certification">
              <h3>Java Programming</h3>
              <p>
                Advanced Java concepts including OOP, JDBC, and project
                development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <div className="container">
          <h2 className="heading">Contact Me</h2>
          <div className="contact-info">
            <p>
              <i className="fas fa-envelope"></i> pranjal9814patil@gmail.com
            </p>
            <p>
              <i className="fas fa-phone"></i> +91 98765 43210
            </p>
            <p>
              <i className="fab fa-linkedin"></i>{" "}
              <a
                href="https://www.linkedin.com/in/pranjal-patil-a98882292"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/pranjal-patil-a98882292
              </a>
            </p>
            <p>
              <i className="fab fa-github"></i>{" "}
              <a href="#" target="_blank" rel="noreferrer">
                github.com/pranjalpatil
              </a>
            </p>
          </div>
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-container">
          <p>© 2025 Pranjal Nandu Patil. All Rights Reserved.</p>
          <p>
            <a href="#home">Home</a> | <a href="#about">About</a> |{" "}
            <a href="#skills">Skills</a> | <a href="#projects">Projects</a> |{" "}
            <a href="#academics">Academics</a> |{" "}
            <a href="#certifications">Certifications</a> |{" "}
            <a href="#contact">Contact</a>
          </p>
          <div className="footer-social">
            <a href="#" target="_blank" rel="noreferrer">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="#" target="_blank" rel="noreferrer">
              <i className="fab fa-github"></i>
            </a>
            <a href="mailto:pranjalpatil@email.com">
              <i className="fas fa-envelope"></i>
            </a>
          </div>
          <div className="back-to-top">
            <a href="#home">
              <i className="fas fa-arrow-up"></i> Back to Top
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
