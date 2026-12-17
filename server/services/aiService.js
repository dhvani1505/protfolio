
// server/services/aiService.js

// Free local FAQ chatbot: no OpenAI API or API key required.

const profile = {
  name: "Dhvani Joshi",
  location: "Surat, Gujarat, India",
  email: "23amtics143@gmail.com",
  degree: "B.Tech in Computer Science and Engineering",
  university: "Uka Tarsadia University (UTU)",
  graduation: "2027",
  cgpa: "9.5",

  career:
    "To build a meaningful career in the technology industry by applying my skills, creativity, and problem-solving abilities to develop innovative solutions. I am eager to explore diverse opportunities, embrace new challenges, continuously learn emerging technologies, and contribute to the growth and success of an organization.",

  skills: [
    "C", "C++", "Java", "Python", "JavaScript", "PHP",
    "HTML", "CSS", "React", "TypeScript", "Bootstrap",
    "Node.js", "Express.js", "MySQL", "MongoDB",
    "PostgreSQL", "SQL", "Postman", "MySQL Workbench",
    "VS Code", "XAMPP", "Git", "GitHub", "AWS",
    "Docker", "Linux"
  ],

  softSkills: [
    "Quick learner", "Problem-solving", "Teamwork",
    "Adaptability", "Communication", "Creativity",
    "Time management", "Self-motivated"
  ],

  languages: [
    "Gujarati – Fluent",
    "Hindi – Fluent",
    "English – Fluent",
    "German – Basic"
  ],

  internships: [
    {
      company: "Wappzo",
      role: "Web Development Intern",
      duration: "October–December 2025 and May 2026",
      technologies: "HTML, Node.js, Next.js and MySQL"
    },
    {
      company: "Durvasa Infotech",
      role: "Web Development Intern",
      duration: "January–March 2026",
      project: "Jewellery E-commerce Website",
      technologies: "PHP and MySQL"
    },
    {
      company: "CodeAlpha",
      role: "Full Stack Development Intern",
      duration: "May 20–June 20, 2026",
      project: "Task Manager Application",
      technologies: "React, Node.js, Express.js and MySQL"
    },
    {
      company: "Atul Limited",
      role: "Full Stack Development Intern – HR Department",
      duration: "September 1, 2026 – Present",
      project: "Saral Employee Application",
      modules: [
        "Help Desk",
        "Suggestion",
        "Role and Access",
        "E-Learning"
      ],
      technologies:
        "React, TypeScript, JavaScript, HTML, CSS, Bootstrap, Node.js, Express.js, PHP, MySQL, MySQL Workbench and Postman",
      responsibility:
        "Primarily frontend development, with occasional backend changes and API integration."
    }
  ],

  projects: [
    {
      name: "TinyLife",
      description: "Personal Life Management Application",
      technologies: "React, Node.js, Express.js and MySQL"
    },
    {
      name: "SCORM Player",
      description: "E-learning Content Player",
      technologies: "React and Node.js"
    },
    {
      name: "Aurelia Jewellery",
      description: "E-commerce Website",
      technologies: "React, Node.js, MySQL and MySQL Workbench"
    },
    {
      name: "Glivelle",
      description: "PHP E-commerce Website",
      technologies: "HTML, CSS, PHP and MySQL"
    },
    {
      name: "Task Manager",
      description: "Task Management Application developed during CodeAlpha internship",
      technologies: "React, Node.js, Express.js and MySQL"
    }
  ],

  certifications: [
    "IBM SkillsBuild – Artificial Intelligence Fundamentals (July 1, 2026)",
    "IBM SkillsBuild – Web Development Fundamentals (July 1, 2026)",
    "IIHT – Diploma in Web Application Development (10 months, A+ grade, December 26, 2025)",
    "AI for Techies – Python Using AI Workshop (December 7, 2025)",
    "HackerRank – SQL Basic",
    "HackerRank – SQL Intermediate"
  ],

  achievements: [
    "Participated in Smart India Hackathon.",
    "Developed multiple practical web development projects.",
    "Earned certifications in AI, web development, Python and SQL.",
    "Gained practical experience through multiple internships.",
    "Currently contributing to the Saral employee application at Atul Limited."
  ]
};

// All 65 HR and interview FAQs.
const faqs = [
  // PERSONAL & INTRODUCTION (1–8)
  {
    q: "Tell me about yourself.",
    k: ["tell me about yourself", "introduce yourself", "self introduction"],
    a: `Hello! I'm Dhvani Joshi, an aspiring technology professional from Surat, Gujarat. I'm pursuing ${profile.degree} at ${profile.university}, with an expected graduation in ${profile.graduation} and a CGPA of ${profile.cgpa}.

I have gained practical experience through internships at Wappzo, Durvasa Infotech, CodeAlpha and Atul Limited. I have worked on projects such as TinyLife, SCORM Player, Aurelia Jewellery, Glivelle and Task Manager.

My technical interests include web development, programming, databases and emerging technologies. I'm a quick learner who enjoys problem-solving, teamwork and continuous learning.`
  },
  {
    q: "Introduce yourself.",
    k: ["introduce me", "your introduction", "short introduction"],
    a: `I'm Dhvani Joshi, a B.Tech Computer Science and Engineering student at Uka Tarsadia University. I'm an aspiring technology professional with practical internship and project experience in web development. I enjoy learning new technologies, solving problems and creating useful applications.`
  },
  {
    q: "What are your strengths?",
    k: ["strengths", "strong points", "your strengths"],
    a: `My key strengths are:
• Quick learning
• Problem-solving
• Teamwork
• Adaptability
• Communication
• Creativity
• Time management
• Self-motivation

These qualities help me learn new technologies, adapt to challenges and contribute to team projects.`
  },
  {
    q: "What are your weaknesses?",
    k: ["weakness", "weak points", "your weaknesses"],
    a: `I continuously work on improving myself. A suitable interview response is: "I sometimes spend extra time refining my work because I want it to be accurate. I'm improving my ability to balance quality with deadlines through better prioritization." This is a suggested answer, not a confirmed personal weakness.`
  },
  {
    q: "What are your hobbies?",
    k: ["hobby", "hobbies", "free time activities"],
    a: "My hobbies have not been specified in my portfolio information, so I don't want to invent an answer."
  },
  {
    q: "How would you describe yourself in three words?",
    k: ["three words", "describe yourself", "three qualities"],
    a: "Quick learner, creative and adaptable. These reflect the soft skills included in my profile."
  },
  {
    q: "What makes you unique?",
    k: ["unique", "different from others", "special about you"],
    a: "My combination of academic learning, practical project development, experience across different internships and willingness to explore new technologies helps me approach challenges with curiosity and adaptability."
  },
  {
    q: "What are your achievements?",
    k: ["achievements", "accomplishments", "proud achievements"],
    a: profile.achievements.map(x => "• " + x).join("\n")
  },

  // CAREER & GOALS (9–16)
  {
    q: "Why did you choose Computer Science?",
    k: ["why computer science", "choose cse", "reason for computer science"],
    a: "I chose Computer Science because it provides opportunities to explore technology, programming and problem-solving. I enjoy learning how applications are developed and how technology can be used to create useful solutions."
  },
  {
    q: "Why do you want to work in our company?",
    k: ["why our company", "join our company", "work in your company"],
    a: "I would like to understand the company's work, culture and opportunities before giving a specific answer. A good response is that I am looking for an environment where I can contribute my skills, learn from experienced people and grow professionally."
  },
  {
    q: "Why should we hire you?",
    k: ["why hire you", "hire me", "select you", "reason to hire"],
    a: "You can consider me for my practical project experience, exposure to different technologies, willingness to learn and problem-solving mindset. I am adaptable, motivated and eager to contribute while continuing to develop my professional skills."
  },
  {
    q: "Where do you see yourself in 5 years?",
    k: ["5 years", "five years", "future position", "future career"],
    a: "In five years, I see myself as a skilled and confident technology professional who has gained strong practical experience, contributed to meaningful projects and continued learning new technologies. I am open to growing into different roles based on my skills and opportunities."
  },
  {
    q: "What are your short-term goals?",
    k: ["short term goals", "short-term goals"],
    a: "My short-term goal is to strengthen my technical and professional skills, gain practical industry experience, contribute to real-world projects and learn from experienced professionals."
  },
  {
    q: "What are your long-term goals?",
    k: ["long term goals", "long-term goals"],
    a: "My long-term goal is to build a meaningful career in the technology industry, take on challenging responsibilities, contribute to innovative solutions and continue growing professionally."
  },
  {
    q: "What motivates you?",
    k: ["motivation", "motivates you", "what drives you"],
    a: "My professional profile highlights learning new technologies, solving problems, building applications and taking on new challenges as important career interests."
  },
  {
    q: "What does success mean to you?",
    k: ["meaning of success", "success mean", "define success"],
    a: "A suitable professional answer is that success means continuous improvement, achieving meaningful goals, creating value through your work and learning from every experience."
  },

  // EDUCATION & TECHNICAL BACKGROUND (17–22)
  {
    q: "Why did you choose B.Tech?",
    k: ["why btech", "choose btech", "reason for btech"],
    a: "I chose B.Tech in Computer Science and Engineering to develop a strong foundation in computing, programming and technology and to explore opportunities to build practical software solutions."
  },
  {
    q: "Which is your favourite subject?",
    k: ["favourite subject", "favorite subject", "best subject"],
    a: "My favourite subject has not been specified in my profile, so I don't want to guess."
  },
  {
    q: "Which programming language do you prefer?",
    k: ["preferred programming language", "favourite programming language", "favorite programming language", "programming language prefer"],
    a: "My profile includes experience with C, C++, Java, Python, JavaScript and PHP. I haven't specified one favourite language."
  },
  {
    q: "What did you learn during your college journey?",
    k: ["college journey", "learned in college", "college learning"],
    a: "My academic journey has included Computer Science and Engineering studies, programming and database technologies, and practical application development through projects and internships."
  },
  {
    q: "What is your favourite technology?",
    k: ["favourite technology", "favorite technology", "preferred technology"],
    a: "I have worked with several technologies, including React, Node.js, Express.js, PHP and MySQL. I haven't specified one favourite technology."
  },
  {
    q: "Are you interested in learning new technologies?",
    k: ["interested in learning", "learn new technologies", "new technology learning"],
    a: "Yes. Continuous learning is an important part of my career objective. I'm eager to explore emerging technologies and adapt to new challenges."
  },

  // INTERNSHIP & PROJECTS (23–30)
  {
    q: "Tell me about your internship experience.",
    k: ["internship experience", "internships", "internship history"],
    a: profile.internships.map(i =>
      `${i.company} – ${i.role}\nDuration: ${i.duration}\n${i.project ? "Project: " + i.project + "\n" : ""}Technologies: ${i.technologies}`
    ).join("\n\n")
  },
  {
    q: "What did you learn during your internship?",
    k: ["learned during internship", "internship learning", "internship skills"],
    a: "My internships gave me exposure to web development, frontend technologies, backend technologies, databases, API integration and practical application development. The technologies varied across Wappzo, Durvasa Infotech, CodeAlpha and Atul Limited."
  },
  {
    q: "Explain your final-year project.",
    k: ["final year project", "final-year project", "major project"],
    a: "My final-year project has not been identified in my profile. I have worked on projects including TinyLife, SCORM Player, Aurelia Jewellery, Glivelle and Task Manager."
  },
  {
    q: "What was your role in the project?",
    k: ["role in project", "your project role", "project contribution"],
    a: "My role depends on the project. At Atul Limited, I primarily develop frontend modules for the Saral employee application, with occasional backend changes and API integration. Other projects use the technologies listed in my portfolio."
  },
  {
    q: "What challenges did you face during project development?",
    k: ["project challenges", "challenges during development", "development problems"],
    a: "My profile doesn't document a specific project challenge. A good interview response should describe a real issue you encountered, how you investigated it, the steps you took and what you learned."
  },
  {
    q: "How did you solve those challenges?",
    k: ["solve challenges", "overcome challenges", "handle project problems"],
    a: "A useful approach is to understand the problem, break it into smaller tasks, research the issue, test possible solutions and verify the result. For a personal interview answer, use an actual example from one of your projects."
  },
  {
    q: "Which project are you most proud of?",
    k: ["most proud project", "proud of project", "favourite project", "favorite project"],
    a: "I have developed TinyLife, SCORM Player, Aurelia Jewellery, Glivelle and Task Manager. I haven't specified which one is my personal favourite, but I can explain any of these projects."
  },
  {
    q: "What would you improve in your project?",
    k: ["improve your project", "project improvements", "future improvements"],
    a: "Possible improvements depend on the project. In general, I would consider usability, responsive design, performance, security, maintainability and additional features after reviewing user requirements."
  },

  // BEHAVIOURAL (31–40)
  {
    q: "Can you work under pressure?",
    k: ["under pressure", "work pressure", "handle pressure"],
    a: "A suitable response is: 'I try to stay organized, understand priorities and divide larger tasks into manageable steps. I focus on completing important work while maintaining quality.'"
  },
  {
    q: "How do you handle failure?",
    k: ["handle failure", "deal with failure", "failure"],
    a: "I would review what went wrong, identify what I can learn from the experience, make improvements and try again with a better approach."
  },
  {
    q: "How do you handle criticism?",
    k: ["handle criticism", "receive criticism", "constructive criticism"],
    a: "I would listen carefully, understand the feedback and use constructive suggestions to improve my work. I see feedback as an opportunity to learn."
  },
  {
    q: "Can you work in a team?",
    k: ["work in a team", "teamwork", "team player"],
    a: "Yes. Teamwork is one of my confirmed soft skills. I value communication, cooperation, adaptability and sharing ideas to achieve common goals."
  },
  {
    q: "How do you handle conflicts with team members?",
    k: ["team conflicts", "conflict with team", "team disagreement"],
    a: "I would listen to the other person's perspective, communicate respectfully, focus on the problem rather than the person and work towards a practical solution."
  },
  {
    q: "How do you manage your time?",
    k: ["manage time", "time management", "organize tasks"],
    a: "Time management is one of my strengths. A useful approach is to prioritize tasks, set realistic deadlines, break work into smaller steps and review progress regularly."
  },
  {
    q: "Are you a quick learner?",
    k: ["quick learner", "learn quickly", "fast learner"],
    a: "Yes. Being a quick learner is one of my confirmed soft skills. I enjoy exploring new technologies and applying what I learn through practical projects."
  },
  {
    q: "How do you handle difficult situations?",
    k: ["difficult situations", "handle difficult", "challenging situations"],
    a: "I try to stay calm, understand the situation, identify possible solutions and take a step-by-step approach. I also ask for guidance when needed."
  },
  {
    q: "What would you do if you made a mistake at work?",
    k: ["mistake at work", "made a mistake", "work mistake"],
    a: "I would take responsibility, inform the appropriate person if necessary, understand the cause, correct the mistake and take steps to prevent it from happening again."
  },
  {
    q: "How do you handle multiple tasks?",
    k: ["multiple tasks", "many tasks", "manage multiple"],
    a: "I would prioritize tasks based on urgency and importance, divide them into smaller steps, track deadlines and communicate early if priorities conflict."
  },

  // COMPANY & JOB-RELATED (41–50)
  {
    q: "What do you know about our company?",
    k: ["know about company", "about your company", "company information"],
    a: "I would need the company's name to provide a specific answer. Before an interview, I would research its products, services, values, recent work and the role requirements."
  },
  {
    q: "Why should we select you over other candidates?",
    k: ["select you over", "other candidates", "why select you"],
    a: "I can offer practical project experience, exposure to different technologies, adaptability and a strong willingness to learn. I would focus on contributing to the team's goals while continuing to improve my skills."
  },
  {
    q: "Are you comfortable working in a team?",
    k: ["comfortable working team", "team environment", "team setting"],
    a: "Teamwork is one of my confirmed soft skills. I value collaboration, communication and learning from other team members."
  },
  {
    q: "Are you willing to relocate?",
    k: ["willing to relocate", "relocation", "move to another city"],
    a: "My relocation preference has not been specified. I would discuss the location and role requirements before confirming."
  },
  {
    q: "Are you comfortable working night shifts?",
    k: ["night shifts", "night shift", "working at night"],
    a: "My availability for night shifts has not been specified. I would need to understand the schedule and job requirements before answering."
  },
  {
    q: "Are you willing to learn new technologies?",
    k: ["willing to learn", "learn new tools", "new technologies"],
    a: "Yes. I am interested in continuous learning and exploring new technologies. Adaptability and quick learning are among my confirmed strengths."
  },
  {
    q: "What are your salary expectations?",
    k: ["salary expectations", "expected salary", "salary"],
    a: "My salary expectations have not been specified. A professional response could be: 'I am open to discussing compensation based on the role, responsibilities, learning opportunities and the company's compensation structure.'"
  },
  {
    q: "When can you join our company?",
    k: ["when can you join", "joining date", "availability to join"],
    a: "My exact joining availability has not been specified. It would depend on the opportunity, current commitments and joining requirements."
  },
  {
    q: "Are you planning higher studies?",
    k: ["higher studies", "further studies", "masters", "postgraduate"],
    a: "My plans for higher studies have not been specified in my profile."
  },
  {
    q: "Do you have any questions for us?",
    k: ["questions for us", "questions for interviewer", "ask interviewer"],
    a: "Yes. Some thoughtful questions I could ask are:\n• What would my main responsibilities be in this role?\n• What technologies does the team work with?\n• How does the company support learning and professional growth?\n• What would success look like in the first few months?"
  },

  // SITUATIONAL HR (51–57)
  {
    q: "What would you do if your manager disagreed with you?",
    k: ["manager disagreed", "disagree with manager", "manager disagreement"],
    a: "I would listen to my manager's reasoning, explain my perspective respectfully and consider the available information. I would support the final decision and focus on the team's objectives."
  },
  {
    q: "What would you do if you could not complete a task before the deadline?",
    k: ["miss deadline", "cannot complete task", "task before deadline", "deadline"],
    a: "I would communicate the issue as early as possible, explain the progress and blockers, discuss priorities and agree on a realistic next step rather than waiting until the deadline passes."
  },
  {
    q: "How would you handle an unhappy client?",
    k: ["unhappy client", "angry client", "difficult client"],
    a: "I would listen carefully without interrupting, understand the client's concern, communicate respectfully and work towards a practical solution. I would keep the client updated on progress."
  },
  {
    q: "What would you do if you didn't know how to complete an assigned task?",
    k: ["don't know how", "do not know how", "assigned task", "unknown task"],
    a: "I would first understand the requirements, research the relevant technology or documentation, try a structured approach and ask an experienced team member for guidance if needed."
  },
  {
    q: "If you get two job offers, how will you choose?",
    k: ["two job offers", "two offers", "choose between jobs"],
    a: "I would compare the responsibilities, learning opportunities, work environment, growth potential and compensation before making a thoughtful decision."
  },
  {
    q: "What would you do if a team member was not contributing?",
    k: ["team member not contributing", "not contributing", "uncooperative teammate"],
    a: "I would communicate with the team member respectfully to understand whether they are facing difficulties, offer support where appropriate and involve the team lead if the issue continues to affect the work."
  },
  {
    q: "How would you react if you received negative feedback?",
    k: ["negative feedback", "react to feedback", "bad feedback"],
    a: "I would listen calmly, understand the areas that need improvement and make an effort to apply the feedback. I believe constructive feedback can help me grow professionally."
  },

  // COMMON FINAL QUESTIONS (58–65)
  {
    q: "What is your biggest fear?",
    k: ["biggest fear", "greatest fear", "fear"],
    a: "My personal fears have not been specified in my profile, so I don't want to invent an answer."
  },
  {
    q: "What is your biggest achievement?",
    k: ["biggest achievement", "greatest achievement", "proudest achievement"],
    a: "My profile includes participation in Smart India Hackathon, multiple practical projects, six certifications and experience across four internships. I haven't identified one as my biggest achievement."
  },
  {
    q: "What is your biggest failure?",
    k: ["biggest failure", "greatest failure", "personal failure"],
    a: "A specific personal failure has not been documented. For an interview, it is best to share a genuine experience, explain what happened and describe what you learned."
  },
  {
    q: "Who inspires you?",
    k: ["who inspires", "inspiration", "role model"],
    a: "My personal inspiration or role model has not been specified in my profile."
  },
  {
    q: "What makes you happy?",
    k: ["makes you happy", "happiness", "what makes happy"],
    a: "My personal sources of happiness have not been specified. My professional profile does highlight learning, creativity and building useful applications as interests."
  },
  {
    q: "What do you expect from your first job?",
    k: ["first job", "expect from job", "first employment"],
    a: "A suitable professional answer is: 'I hope to gain practical experience, learn from experienced colleagues, take responsibility for meaningful work and continue developing my technical and communication skills.'"
  },
  {
    q: "What does teamwork mean to you?",
    k: ["teamwork mean", "meaning of teamwork", "define teamwork"],
    a: "Teamwork means collaborating towards a shared goal, communicating clearly, respecting different perspectives, supporting colleagues and taking responsibility for your part of the work."
  },
  {
    q: "Do you have any questions for the interviewer?",
    k: ["questions for interviewer", "ask the interviewer", "anything to ask"],
    a: "Yes. I could ask about the team's current projects, technologies used in the role, training opportunities, performance expectations and opportunities for professional growth."
  }
];

// Normalize text for matching.
function normalize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Find the most relevant FAQ.
function findBestFAQ(message) {
  const query = normalize(message);

  let bestMatch = null;
  let bestScore = 0;

  for (const faq of faqs) {
    const question = normalize(faq.q);

    if (query === question || query.includes(question)) {
      return faq;
    }

    let score = 0;

    for (const keyword of faq.k) {
      const normalizedKeyword = normalize(keyword);

      if (normalizedKeyword && query.includes(normalizedKeyword)) {
        score += normalizedKeyword.split(" ").length + 1;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestMatch = faq;
    }
  }

  return bestScore >= 2 ? bestMatch : null;
}

// Local chatbot response engine.
function getAIResponse(message) {
  if (!message || typeof message !== "string") {
    return "Please enter a question so I can help you. 🌸";
  }

  const q = normalize(message);

  if (q.length > 1000) {
    return "Please keep your question under 1000 characters. 💗";
  }

  // Greetings
  if (/^(hi|hello|hey|good morning|good afternoon|good evening)$/.test(q)) {
    return "Hello! 🌸 Welcome to Dhvani's portfolio. I'm Know Dhvani, her portfolio assistant. Ask me about her education, internships, projects, technical skills, certifications or HR interview questions!";
  }

  if (q.includes("thank")) {
    return "You're very welcome! 💗 Feel free to ask me another question about Dhvani.";
  }

  // Direct profile questions
  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("reach dhvani")
  ) {
    return `You can contact Dhvani through her professional email:

${profile.email}

Location: ${profile.location}`;
  }

  if (q.includes("mobile number") || q.includes("phone number")) {
    return "Dhvani's mobile number is private. You can contact her through her professional email: " + profile.email;
  }

  if (
    q.includes("education") ||
    q.includes("college") ||
    q.includes("university") ||
    q.includes("cgpa") ||
    q.includes("degree")
  ) {
    return `## Education

• Degree: ${profile.degree}
• University: ${profile.university}
• Expected graduation: ${profile.graduation}
• CGPA: ${profile.cgpa}`;
  }

  if (
    q.includes("all projects") ||
    q.includes("list projects") ||
    q === "projects" ||
    q.includes("project list")
  ) {
    return "## Dhvani's Projects\n\n" + profile.projects.map((p, i) =>
      `${i + 1}. **${p.name}**\n${p.description}\nTechnologies: ${p.technologies}`
    ).join("\n\n");
  }

  if (
    q.includes("all internships") ||
    q.includes("list internships") ||
    q === "internships"
  ) {
    return "## Internship Experience\n\n" + profile.internships.map(i =>
      `**${i.company} – ${i.role}**\nDuration: ${i.duration}\n${i.project ? "Project: " + i.project + "\n" : ""}Technologies: ${i.technologies}`
    ).join("\n\n");
  }

  if (
    q.includes("all skills") ||
    q.includes("technical skills") ||
    q.includes("technology stack")
  ) {
    return "## Technical Skills\n\n" + profile.skills.join(" • ");
  }

  if (
    q.includes("all certificates") ||
    q.includes("list certifications") ||
    q.includes("certifications")
  ) {
    return "## Certifications\n\n" + profile.certifications.map((c, i) => `${i + 1}. ${c}`).join("\n\n");
  }

  if (
    q.includes("career objective") ||
    q.includes("career goal") ||
    q.includes("career goals")
  ) {
    return "## Career Objective\n\n" + profile.career;
  }

  if (
    q.includes("languages") ||
    q.includes("which languages")
  ) {
    return "## Languages\n\n" + profile.languages.join("\n");
  }

  // Match one of the 65 interview FAQs.
  const faq = findBestFAQ(message);

  if (faq) {
    return `## ${faq.q}\n\n${faq.a}`;
  }

  // Internship-specific questions
  const internship = profile.internships.find(i =>
    q.includes(normalize(i.company))
  );

  if (internship) {
    return `## ${internship.company}

**Role:** ${internship.role}

**Duration:** ${internship.duration}

${internship.project ? "**Project:** " + internship.project + "\n\n" : ""}**Technologies:** ${internship.technologies}`;
  }

  // Project-specific questions
  const project = profile.projects.find(p =>
    q.includes(normalize(p.name))
  );

  if (project) {
    return `## ${project.name}

**Type:** ${project.description}

**Technologies:** ${project.technologies}`;
  }

  // Show only the Other Questions dropdown for unrecognized questions.
  return "[[OTHER_QUESTIONS]]";
}

module.exports = { getAIResponse };
