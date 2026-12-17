import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Intro.css";

const Intro = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);

          return 100;
        }

        return Math.min(prev + 2, 100);
      });
    }, 35);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        setFinished(true);
      }, 600);

      return () => clearTimeout(timeout);
    }
  }, [progress]);

  return (
    <AnimatePresence
      onExitComplete={onComplete}
    >
      {!finished && (
        <motion.div
          className="intro-screen"
          exit={{ y: "-100%" }}
          transition={{
            duration: 1.1,
            ease: [0.76, 0, 0.24, 1],
          }}
        >
          <div className="intro-top">
            <span>PORTFOLIO © 2026</span>
            <span>CREATIVE DEVELOPER</span>
          </div>

          <div className="intro-content">
            <motion.p
              className="intro-small"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              WELCOME TO MY WORLD
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 70 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.6,
                duration: 1.2,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              Creating
              <br />
              <span>Digital</span> Experiences.
            </motion.h1>

            <motion.p
              className="intro-description"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              DESIGN · DEVELOPMENT · INNOVATION
            </motion.p>
          </div>

          <div className="intro-bottom">
            <div className="progress-info">
              <span>LOADING EXPERIENCE</span>
              <span>{progress}%</span>
            </div>

            <div className="progress-track">
              <motion.div
                className="progress-fill"
                animate={{ width: `${progress}%` }}
              />
            </div>

            <div className="intro-footer">
              <span>EST. 2026</span>
              <span>PLEASE WAIT</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Intro;