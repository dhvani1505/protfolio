import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Server,
  Database,
  Cloud,
  Terminal,
  Layers,
  Smartphone,
} from "lucide-react";
import "./Skills.css";

const skillGroups = [
  {
    number: "01",
    title: "Frontend Development",
    icon: Globe,
    description: "Building beautiful and responsive interfaces.",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Bootstrap"],
  },
  {
    number: "02",
    title: "Backend Development",
    icon: Server,
    description: "Developing powerful application logic and APIs.",
    skills: ["Node.js", "Express.js", "PHP", "Python", "REST APIs"],
  },
  {
    number: "03",
    title: "Database Management",
    icon: Database,
    description: "Managing and organizing application data.",
    skills: ["MySQL", "MongoDB", "PostgreSQL", "SQL"],
  },
  {
    number: "04",
    title: "Cloud & DevOps",
    icon: Cloud,
    description: "Exploring cloud infrastructure and deployment.",
    skills: ["AWS", "Docker", "Git", "GitHub", "Linux"],
  },
  {
    number: "05",
    title: "Programming",
    icon: Code2,
    description: "Developing logical and problem-solving skills.",
    skills: ["C", "C++", "Java", "Python", "JavaScript"],
  },
  {
    number: "06",
    title: "Development Tools",
    icon: Terminal,
    description: "Tools used for building and managing projects.",
    skills: ["VS Code", "Postman", "XAMPP", "Workbench"],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-heading">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          ( 02 — MY EXPERTISE )
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          My creative
          <br />
          <span>toolkit.</span>
        </motion.h2>

        <motion.div
          className="skills-intro"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          Technologies and tools I use to transform ideas
          into meaningful digital experiences.
        </motion.div>
      </div>

      <motion.div
        className="skills-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {skillGroups.map((group) => {
          const Icon = group.icon;

          return (
            <motion.div
              className="skill-card"
              key={group.number}
              variants={cardVariants}
              whileHover={{
                y: -9,
                transition: { duration: 0.3 },
              }}
            >
              <div className="skill-card-top">
                <span>{group.number} / 06</span>
                <Icon size={25} strokeWidth={1.3} />
              </div>

              <h3>{group.title}</h3>

              <p className="skill-description">
                {group.description}
              </p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.08 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>

              <div className="skill-card-line" />
            </motion.div>
          );
        })}
      </motion.div>

      <div className="skills-bottom">
        <Layers size={19} strokeWidth={1.3} />
        <p>ALWAYS LEARNING. ALWAYS CREATING.</p>
        <Smartphone size={19} strokeWidth={1.3} />
      </div>
    </section>
  );
};

export default Skills;