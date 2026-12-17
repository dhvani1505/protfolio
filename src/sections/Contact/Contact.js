
import React, { useState } from "react";
import { motion } from "framer-motion";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const myEmail = "joshidhvani5@gmail.com";

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Contact from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href =
      `mailto:${myEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">03 — GET IN TOUCH</span>

          <h2>
            Let's create something <span>beautiful.</span>
          </h2>

          <p>
            Have an idea, opportunity, or just want to say hello?
            I'd love to hear from you!
          </p>
        </motion.div>

        <div className="contact-content">

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Let's talk!</h3>

            <p>
              I'm always open to discussing new projects,
              creative ideas, and opportunities to learn
              and grow.
            </p>

            <div className="contact-email">
              <span>EMAIL ME</span>
              <a href={`mailto:${myEmail}`}>
                {myEmail}
              </a>
            </div>

            <div className="contact-socials">
              <a
                href="https://github.com/dhvani1505"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <label>Your Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <label>Your Message</label>
            <textarea
              name="message"
              placeholder="Tell me about your idea..."
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Send Message ↗
            </button>
          </motion.form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
