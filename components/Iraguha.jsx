import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Menu, X, Github, Linkedin, Mail, User, Code, Database, Brain } from "lucide-react";
import { FaPython, FaSolidity } from "react-icons/fa";
import { SiReact, SiNextdotjs, SiTailwindcss, SiFramer, SiNodedotjs, SiExpress, SiPhp, SiMysql, SiMongodb, SiTypescript, SiGit } from "react-icons/si";

// Your personal tech stack (organized for UI)
const techStack = {
  frontend: [
    { icon: SiReact, name: "React", color: "#61DAFB" },
    { icon: SiNextdotjs, name: "Next.js", color: "#000000" },
    { icon: SiTailwindcss, name: "Tailwind CSS", color: "#38BDF8" },
    { icon: SiFramer, name: "Framer Motion", color: "#0055FF" },
  ],
  backend: [
    { icon: SiNodedotjs, name: "Node.js", color: "#43853D" },
    { icon: SiExpress, name: "Express", color: "#000000" },
    { icon: SiPhp, name: "PHP", color: "#777BB4" },
    { icon: SiMysql, name: "MySQL", color: "#4479A1" },
    { icon: SiMongodb, name: "MongoDB", color: "#47A248" },
  ],
  programming: [
    { icon: SiTypescript, name: "TypeScript", color: "#3178C6" },
    { icon: FaPython, name: "Python", color: "#3776AB" },
    { icon: FaSolidity, name: "Solidity", color: "#AA6746" },
    { icon: SiGit, name: "Git", color: "#F05032" },
  ],
  interests: [
    { icon: Brain, name: "AI/ML", color: "#FF6F00" },
    { icon: Code, name: "Blockchain/Web3", color: "#627EEA" },
  ]
};

// Sample AI responses (tied to your expertise)
const aiResponses = {
  creator: `Hi! I was built by **Iraguha Jean Aime**—a passionate Software Engineer and Full-Stack Developer from Rwanda. 

Here's more about him:
- He specializes in modern web development (React, Next.js, Node.js) and emerging tech like Blockchain & AI.
- Over the years, he's built real-world solutions: school management systems, inventory tools, and parking management platforms.
- Currently, he's developing this AI system to simplify software development workflows and provide intelligent insights for users in Rwanda and beyond.
- His core vision: Leverage technology to solve local problems, share knowledge, and inspire other developers.

You can learn more about his work on his GitHub or LinkedIn!`,
  react: `As a React expert (per my creator, Iraguha), here's a quick tip: For large apps, use **React Query** or **SWR** for data fetching instead of manual state management—it reduces boilerplate and handles caching/background updates automatically. 

Iraguha often uses Framer Motion with React for smooth animations (he built this UI with it!) and Tailwind CSS for responsive styling.`,
  node: `For Node.js backend development (one of Iraguha's specialties), he recommends:
1. Using Express.js for REST APIs (or NestJS for enterprise-scale apps)
2. Implementing input validation with Zod or Joi to prevent security issues
3. Using PM2 for process management in production
4. For databases, he prefers MongoDB for flexible data models or MySQL for relational data.`,
  ai: `My creator, Iraguha, is deeply interested in AI/ML. This system is part of his journey to build accessible AI tools for developers in Rwanda. 

He's currently exploring:
- Integrating open-source LLMs (like Llama 2) into web apps
- Building AI-powered code assistants
- Using Python/TensorFlow for custom model training`,
  default: `Hi there! I'm an AI assistant built by Iraguha Jean Aime—a Rwandan Full-Stack Developer. 

You can ask me about:
- Iraguha's background/work
- Web development (React, Node.js, Tailwind, etc.)
- Blockchain/Web3
- AI/ML
- His projects (school management systems, inventory tools, etc.)`
};

export default function IraguhaAIAssistant() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi! I'm an AI assistant built by Iraguha Jean Aime. Ask me about his work, web development, or my capabilities."
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const chatEndRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle sending messages
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    // Add user message to chat
    const newUserMessage = { role: "user", content: inputText.trim() };
    setMessages(prev => [...prev, newUserMessage]);
    setInputText("");
    setIsTyping(true);

    // Determine AI response based on user input
    let responseContent;
    const lowerInput = inputText.toLowerCase();

    if (lowerInput.includes("who created you") || lowerInput.includes("who made you") || lowerInput.includes("creator")) {
      responseContent = aiResponses.creator;
    } else if (lowerInput.includes("react") || lowerInput.includes("next.js") || lowerInput.includes("tailwind")) {
      responseContent = aiResponses.react;
    } else if (lowerInput.includes("node") || lowerInput.includes("express") || lowerInput.includes("backend")) {
      responseContent = aiResponses.node;
    } else if (lowerInput.includes("ai") || lowerInput.includes("ml") || lowerInput.includes("machine learning")) {
      responseContent = aiResponses.ai;
    } else {
      responseContent = aiResponses.default;
    }

    // Simulate typing delay
    await new Promise(resolve => setTimeout(resolve, 1200));
    setIsTyping(false);
    setMessages(prev => [...prev, { role: "assistant", content: responseContent }]);
  };

  // Format markdown-like text (basic parsing for bold/line breaks)
  const formatMessage = (text) => {
    return text
      .split("\n")
      .map((line, i) => (
        <p key={i} className="mb-2 last:mb-0">
          {line.replace(/\*\*(.*?)\*\*/g, (_, match) => (
            <strong className="font-semibold text-blue-400">{match}</strong>
          ))}
        </p>
      ));
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white overflow-hidden">
      {/* Mobile Sidebar Toggle */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="fixed top-4 left-4 z-50 p-2 rounded-full bg-gray-800 md:hidden"
      >
        <Menu size={20} />
      </button>

      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700 z-10">
        <div className="flex items-center gap-3">
          <motion.div 
            className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <Brain size={24} />
          </motion.div>
          <h1 className="text-xl font-bold">Iraguha AI Assistant</h1>
        </div>
        <div className="flex items-center gap-3">
          <a href="https://github.com/jeanaimeiraguha" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-blue-400 transition">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/iraguha-jean-aime-77a13b318/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-blue-400 transition">
            <Linkedin size={20} />
          </a>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar (Your Profile & Tech Stack) */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              className="fixed top-0 left-0 bottom-0 w-64 bg-gray-800 border-r border-gray-700 z-40 p-6 md:relative md:static md:w-64"
            >
              <button
                onClick={() => setSidebarOpen(false)}
                className="absolute top-4 right-4 md:hidden p-1 rounded-full bg-gray-700"
              >
                <X size={20} />
              </button>

              {/* Your Profile */}
              <div className="flex flex-col items-center mb-8">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center mb-3">
                  <User size={32} />
                </div>
                <h2 className="text-xl font-bold">Iraguha Jean Aime</h2>
                <p className="text-sm text-gray-400">Full-Stack Developer • Rwanda</p>
              </div>

              {/* Tech Stack Sections */}
              {Object.entries(techStack).map(([category, techs]) => (
                <div key={category} className="mb-6">
                  <h3 className="text-sm uppercase font-semibold text-gray-400 mb-3">{category.charAt(0).toUpperCase() + category.slice(1)}</h3>
                  <div className="flex flex-wrap gap-2">
                    {techs.map((tech, i) => {
                      const Icon = tech.icon;
                      return (
                        <motion.div
                          key={i}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gray-700 text-xs"
                          whileHover={{ scale: 1.05, backgroundColor: tech.color + "20" }}
                        >
                          <Icon size={14} className="text-[tech.color]" />
                          <span>{tech.name}</span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Contact Links */}
              <div className="mt-auto pt-4 border-t border-gray-700">
                <h3 className="text-sm uppercase font-semibold text-gray-400 mb-3">Contact</h3>
                <div className="flex flex-col gap-2">
                  <a 
                    href="https://github.com/jeanaimeiraguha" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-300 hover:text-blue-400 transition"
                  >
                    <Github size={16} />
                    <span>GitHub</span>
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/iraguha-jean-aime-77a13b318/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-300 hover:text-blue-400 transition"
                  >
                    <Linkedin size={16} />
                    <span>LinkedIn</span>
                  </a>
                  <a 
                    href="mailto:jeanaimeiraguha@gmail.com"
                    className="flex items-center gap-2 text-sm text-gray-300 hover:text-blue-400 transition"
                  >
                    <Mail size={16} />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chat Window */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 p-6 overflow-y-auto bg-gray-900">
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex mb-6 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div 
                    className={`max-w-[80%] p-4 rounded-lg ${
                      message.role === "user" 
                        ? "bg-blue-600 rounded-tr-none" 
                        : "bg-gray-800 rounded-tl-none"
                    }`}
                  >
                    {formatMessage(message.content)}
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start mb-6"
                >
                  <div className="bg-gray-800 p-4 rounded-lg rounded-tl-none max-w-[80%]">
                    <div className="flex gap-1">
                      <motion.span 
                        className="w-2 h-2 rounded-full bg-gray-400"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                      />
                      <motion.span 
                        className="w-2 h-2 rounded-full bg-gray-400"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
                      />
                      <motion.span 
                        className="w-2 h-2 rounded-full bg-gray-400"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={chatEndRef} />
          </div>

          {/* Input Area */}
          <form 
            onSubmit={handleSendMessage}
            className="p-4 bg-gray-800 border-t border-gray-700"
          >
            <div className="flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask me about Iraguha or web development..."
                className="flex-1 px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
                autoFocus
              />
              <button
                type="submit"
                className="p-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition"
                disabled={!inputText.trim()}
              >
                <Send size={20} />
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">
              Example questions: "Who created you?", "Tell me about React tips", "What is Iraguha's work?"
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}