import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  ChevronDown,
} from "lucide-react";
import "./Chatbot.css";

// Suggested portfolio questions
const suggestions = [
  "Tell me about Dhvani",
  "What are her technical skills?",
  "Tell me about her projects",
  "Where does she see herself in 5 years?",
];

// All 65 HR and interview questions
const otherQuestionGroups = [
  {
    category: "Personal & Introduction",
    questions: [
      "Tell me about yourself.",
      "Introduce yourself.",
      "What are your strengths?",
      "What are your weaknesses?",
      "What are your hobbies?",
      "How would you describe yourself in three words?",
      "What makes you unique?",
      "What are your achievements?",
    ],
  },
  {
    category: "Career & Goals",
    questions: [
      "Why did you choose Computer Science?",
      "Why do you want to work in our company?",
      "Why should we hire you?",
      "Where do you see yourself in 5 years?",
      "What are your short-term goals?",
      "What are your long-term goals?",
      "What motivates you?",
      "What does success mean to you?",
    ],
  },
  {
    category: "Education & Technical",
    questions: [
      "Why did you choose B.Tech?",
      "Which is your favourite subject?",
      "Which programming language do you prefer?",
      "What did you learn during your college journey?",
      "What is your favourite technology?",
      "Are you interested in learning new technologies?",
    ],
  },
  {
    category: "Internship & Projects",
    questions: [
      "Tell me about your internship experience.",
      "What did you learn during your internship?",
      "Explain your final-year project.",
      "What was your role in the project?",
      "What challenges did you face during project development?",
      "How did you solve those challenges?",
      "Which project are you most proud of?",
      "What would you improve in your project?",
    ],
  },
  {
    category: "Behavioural Questions",
    questions: [
      "Can you work under pressure?",
      "How do you handle failure?",
      "How do you handle criticism?",
      "Can you work in a team?",
      "How do you handle conflicts with team members?",
      "How do you manage your time?",
      "Are you a quick learner?",
      "How do you handle difficult situations?",
      "What would you do if you made a mistake at work?",
      "How do you handle multiple tasks?",
    ],
  },
  {
    category: "Company & Job-Related",
    questions: [
      "What do you know about our company?",
      "Why should we select you over other candidates?",
      "Are you comfortable working in a team?",
      "Are you willing to relocate?",
      "Are you comfortable working night shifts?",
      "Are you willing to learn new technologies?",
      "What are your salary expectations?",
      "When can you join our company?",
      "Are you planning higher studies?",
      "Do you have any questions for us?",
    ],
  },
  {
    category: "Situational HR",
    questions: [
      "What would you do if your manager disagreed with you?",
      "What would you do if you could not complete a task before the deadline?",
      "How would you handle an unhappy client?",
      "What would you do if you didn't know how to complete an assigned task?",
      "If you get two job offers, how will you choose?",
      "What would you do if a team member was not contributing?",
      "How would you react if you received negative feedback?",
    ],
  },
  {
    category: "Common Final Questions",
    questions: [
      "What is your biggest fear?",
      "What is your biggest achievement?",
      "What is your biggest failure?",
      "Who inspires you?",
      "What makes you happy?",
      "What do you expect from your first job?",
      "What does teamwork mean to you?",
      "Do you have any questions for the interviewer?",
    ],
  },
];

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! 🌸 I'm Dhvani's AI assistant. I'm here to help you learn more about her journey, skills and projects. What would you like to know?",
    },
  ]);

  // Automatically scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Send message to backend
  const sendMessage = async (text = message) => {
    if (!text.trim() || loading) return;

    const userMessage = text.trim();

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      // Get deployed backend URL
      const apiBaseUrl = process.env.REACT_APP_API_URL
        ? process.env.REACT_APP_API_URL.trim().replace(/\/+$/, "")
        : "";

      console.log("Dhvani AI Backend URL:", apiBaseUrl || "(missing)");

      if (!apiBaseUrl) {
        throw new Error(
          "Backend URL is missing. Set REACT_APP_API_URL in Vercel Environment Variables and redeploy the frontend."
        );
      }

      const response = await axios.post(
        `${apiBaseUrl}/api/chat`,
        {
          message: userMessage,
        },
        {
          timeout: 30000,
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (typeof response.data.reply !== "string") {
        throw new Error("Invalid response from server.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: response.data.reply,
        },
      ]);
    } catch (error) {
      console.error("Chatbot API Error:", error);

      let errorMessage =
        error.response?.data?.error ||
        error.message ||
        "Unable to connect to the server.";

      if (error.code === "ERR_NETWORK") {
        errorMessage =
          "Cannot connect to the server. Please check whether the backend is running.";
      }

      if (error.code === "ECONNABORTED") {
        errorMessage =
          "The request took too long. Please try again.";
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `Sorry! ${errorMessage} 💗`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Other Questions dropdown
  const renderOtherQuestions = () => (
    <div className="other-questions">
      <details className="main-question-dropdown">
        <summary>
          <span>✨ Other Questions</span>
          <ChevronDown size={17} />
        </summary>

        <div className="other-question-list">
          {otherQuestionGroups.map((group) => (
            <details
              className="question-category"
              key={group.category}
            >
              <summary>
                <span>{group.category}</span>
                <ChevronDown size={15} />
              </summary>

              <div className="question-options">
                {group.questions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => sendMessage(question)}
                    disabled={loading}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </details>
          ))}
        </div>
      </details>
    </div>
  );

  return (
    <div className="chatbot-wrapper">

      {/* Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chatbot-window"
            initial={{
              opacity: 0,
              y: 30,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 30,
              scale: 0.9,
            }}
            transition={{ duration: 0.25 }}
          >

            {/* Header */}
            <div className="chatbot-header">
              <div className="chatbot-avatar">
                <Bot size={22} />
              </div>

              <div className="chatbot-header-info">
                <h3>Dhvani AI</h3>
                <span>Here to help you discover ✨</span>
              </div>

              <button
                className="chatbot-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close chatbot"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="chatbot-messages">
              {messages.map((msg, index) => {
                const showOtherQuestions =
                  msg.role === "assistant" &&
                  msg.text.trim() === "[[OTHER_QUESTIONS]]";

                return (
                  <div
                    key={index}
                    className={`chat-message ${msg.role}`}
                  >
                    {/* Avatar */}
                    <div className="message-avatar">
                      {msg.role === "assistant" ? (
                        <Bot size={15} />
                      ) : (
                        <User size={15} />
                      )}
                    </div>

                    {/* Message Content */}
                    <div className="message-text">
                      {msg.role === "assistant" ? (
                        <>
                          {!showOtherQuestions && (
                            <ReactMarkdown
                              remarkPlugins={[remarkGfm]}
                            >
                              {msg.text}
                            </ReactMarkdown>
                          )}

                          {index > 0 && renderOtherQuestions()}
                        </>
                      ) : (
                        msg.text
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Typing Indicator */}
              {loading && (
                <div className="typing-indicator">
                  <Bot size={15} />
                  Dhvani AI is typing...
                </div>
              )}

              <div ref={messagesEndRef} />

              {/* Initial Suggestions */}
              {messages.length === 1 && (
                <div className="chat-suggestions">
                  <p>Try asking:</p>

                  {suggestions.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => sendMessage(item)}
                      disabled={loading}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              className="chatbot-input"
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
            >
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask me anything..."
                disabled={loading}
              />

              <button
                type="submit"
                disabled={loading || !message.trim()}
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chatbot Button */}
      <motion.button
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label={
          isOpen
            ? "Close Dhvani AI chatbot"
            : "Open Dhvani AI chatbot"
        }
      >
        {isOpen ? (
          <X size={25} />
        ) : (
          <MessageCircle size={25} />
        )}
      </motion.button>
    </div>
  );
}

export default Chatbot;