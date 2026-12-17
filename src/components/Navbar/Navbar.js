import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <motion.nav
      className="navbar"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.3 }}
    >
      <a href="#home" className="nav-logo">
        PORT<span>FOLIO.</span>
      </a>

      <div className="nav-links">
  <a href="#home">Home</a>
  <a href="#about">About</a>
  <a href="#skills">Skills</a>
  <a href="#projects">Work</a>
  <a href="#contact">Contact</a>
</div>

      <a href="mailto:your-email@example.com" className="nav-contact">
        Let's Talk <ArrowUpRight size={15} />
      </a>
    </motion.nav>
  );
};

export default Navbar;