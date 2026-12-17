
import React from "react";
import { motion } from "framer-motion";
import "./Projects.css";

const projects = [
  {
    number: "01",
    title: "SCORM Player",
    category: "Web Application",
    description:
      "A web-based SCORM player built using React and Node.js for delivering SCORM learning content.",
    technologies: ["React", "Node.js", "JavaScript"],
    color: "sage",
    icon: "🎓",
    live: "https://scorm-player-alpha.vercel.app/",
    github: "https://github.com/dhvani1505/scorm-player",
    linkedin:
      "https://www.linkedin.com/feed/update/urn:li:activity:7521151438102847488/",
  },
  {
    number: "02",
    title: "Aurelia Jewellery",
    category: "Jewellery E-Commerce",
    description:
      "A jewellery shopping website created to showcase jewellery products through an attractive online shopping experience.",
    technologies: ["JavaScript", "E-Commerce"],
    color: "lavender",
    icon: "💎",
    live: "https://aurelia-jewellery-1.onrender.com/",
    github: "https://github.com/dhvani1505/aurelia-jewellery",
    linkedin:
      "https://www.linkedin.com/feed/update/urn:li:activity:7515326167940517888/",
  },
  {
    number: "03",
    title: "TinyLife",
    category: "Personal Life Management",
    description:
      "A personal life management application designed to help users organize different aspects of their daily lives.",
    technologies: ["TypeScript"],
    color: "peach",
    icon: "🌸",
    live: "https://tinylife-delta.vercel.app/login",
    github: null,
    linkedin:
      "https://www.linkedin.com/feed/update/urn:li:activity:7505465397522055169/",
  },
  {
    number: "04",
    title: "Glivelle",
    category: "E-Commerce Website",
    description:
      "An online shopping website designed to provide customers with a convenient and user-friendly shopping experience.",
    technologies: ["PHP", "E-Commerce"],
    color: "pink",
    icon: "🛍️",
    live: null,
    github: "https://github.com/dhvani1505/glivelle",
    linkedin: null,
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">02 — MY WORK</span>
          <h2>Things I've <span>created.</span></h2>
          <p>
            A collection of projects that reflect my creativity,
            learning, and passion for development.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className={`project-card ${project.color}`}
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              whileHover={{ y: -8 }}
            >
              <div className="project-top">
                <span className="project-number">{project.number}</span>
                <span className="project-icon">{project.icon}</span>
              </div>

              <span className="project-category">{project.category}</span>
              <h3>{project.title}</h3>
              <p className="project-description">
                {project.description}
              </p>

              <div className="technology-list">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer">
                    Live Demo ↗
                  </a>
                )}

                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </a>
                )}

                {project.linkedin && (
                  <a href={project.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn ↗
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="github-profile-link">
          <a
            href="https://github.com/dhvani1505"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore My GitHub ↗
          </a>
        </div>

        <div className="linkedin-profile-link">
          <a
            href="https://www.linkedin.com/in/dhvani-joshi-1a574226a/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit My LinkedIn Profile ↗
          </a>
        </div>

      </div>
    </section>
  );
}

export default Projects;
