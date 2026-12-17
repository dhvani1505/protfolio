
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, GraduationCap, Sparkles } from "lucide-react";
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <motion.div
          className="about-image"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <img
            src="/assets/images/profile.png"
            alt="My professional profile"
            className="profile-photo"
          />
          <span className="image-caption">A little about me ✿</span>
        </motion.div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">01 — ABOUT ME</span>
          <h2>
            Turning ideas into
            <span> digital experiences.</span>
          </h2>

          <p>
            Hello! I'm a Computer Science and Engineering student
            passionate about web development and technology. I enjoy
            creating beautiful, responsive, and user-friendly
            applications while learning new tools and technologies.
          </p>

          <p>
            I love solving problems, exploring creative ideas, and
            turning what I learn into practical projects.
          </p>

          <div className="about-highlights">
            <div><GraduationCap /> Computer Science Student</div>
            <div><Code2 /> Full Stack Development</div>
            <div><Sparkles /> Creative Problem Solver</div>
          </div>

          <a href="#contact" className="about-button">
            Let's Connect <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
