import React, { useState } from "react";

import Intro from "./components/Intro/Intro";
import Hero from "./sections/Hero/Hero";
import About from "./sections/About/About";
import Skills from "./sections/Skills/Skills";
import Projects from "./sections/Projects/Projects";
import Contact from "./sections/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Chatbot from "./components/Chatbot/Chatbot";

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      {showIntro && (
        <Intro onComplete={() => setShowIntro(false)} />
      )}

      {!showIntro && (
        <>
         <Hero />
<About />
<Skills />
<Projects />
<Contact />
<Footer />
<Chatbot />
        </>
      )}
    </>
  );
}

export default App;