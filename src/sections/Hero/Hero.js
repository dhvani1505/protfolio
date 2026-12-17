
import React, { Suspense } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  Target,
  Eye
} from "lucide-react";

import Scene from "../../three/Scene";
import Navbar from "../../components/Navbar/Navbar";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <Navbar />

      <div className="hero-main">

        <div className="hero-topline">
          <span>✦ A LITTLE INTRODUCTION</span>
          <span>MY WORLD · MY JOURNEY · MY STORY</span>
        </div>

        <div className="hero-content">

          {/* LEFT SIDE */}
          <div className="hero-text">

            <motion.p
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              HELLO THERE, WELCOME TO MY SPACE!
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              Hello,
              <br />
              I'm <span>Dhvani.</span>
            </motion.h1>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              Thank you for visiting my little corner of the internet.
              I'm glad you're here! I'm someone who loves exploring ideas,
              learning new things, and turning creativity into something
              meaningful.
              <br /><br />
              Take a little time to explore my profile, discover my journey,
              and get to know the mission and vision that inspire me.
            </motion.p>

            {/* MISSION AND VISION */}
            <motion.div
              className="hero-values"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <div className="hero-value-card">
                <div className="value-icon">
                  <Target size={19} />
                </div>
                <div>
                  <h3>My Mission</h3>
                  <p>
                    To transform curiosity into creative digital experiences,
                    keep learning, and solve problems with thoughtful ideas.
                  </p>
                </div>
              </div>

              <div className="hero-value-card">
                <div className="value-icon lavender-icon">
                  <Eye size={19} />
                </div>
                <div>
                  <h3>My Vision</h3>
                  <p>
                    To grow into a developer who combines creativity and
                    technology to build meaningful solutions that make a difference.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.a
              href="#projects"
              className="hero-button"
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.96 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              Explore My Journey
              <ArrowUpRight size={18} />
            </motion.a>

          </div>

          {/* RIGHT SIDE - EXISTING 3D SCENE */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.3, delay: 0.5 }}
          >
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />

            <Suspense fallback={null}>
              <Scene />
            </Suspense>

            <div className="hero-visual-label">
              <Sparkles size={13} />
              <span>A CURIOUS MIND · A CREATIVE SOUL</span>
            </div>
          </motion.div>

        </div>

        <div className="hero-bottom">
          <div>
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={16} />
          </div>

          <p>LEARN · CREATE · GROW</p>
        </div>

      </div>
    </section>
  );
};

export default Hero;
