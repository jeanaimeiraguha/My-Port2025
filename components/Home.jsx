import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaVolumeUp } from "react-icons/fa";
import { ChevronDown, Download } from "lucide-react";
import Confetti from "react-confetti";
import {
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiPython,
  SiTensorflow,
  SiEthereum,
  SiTailwindcss,
  SiFramer,
} from "react-icons/si";

const Home = () => {
  const [showConfetti, setShowConfetti] = useState(true);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const audioRef = useRef(null);

  // Handle confetti animation
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    setTimeout(() => setShowConfetti(false), 4000);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Tech stack icons
  const techStack = [
    { icon: SiReact, color: "#61DAFB" },
    { icon: SiTypescript, color: "#3178C6" },
    { icon: SiNodedotjs, color: "#43853D" },
    { icon: SiPython, color: "#3776AB" },
    { icon: SiTensorflow, color: "#FF6F00" },
    { icon: SiEthereum, color: "#627EEA" },
    { icon: SiTailwindcss, color: "#38BDF8" },
    { icon: SiFramer, color: "#0055FF" },
  ];

  const playAudio = () => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  };

  return (
    <section className="flex flex-col items-center justify-center h-screen text-center bg-gray-900 text-white relative overflow-hidden">
      <AnimatePresence>
        {showConfetti && (
          <Confetti
            width={windowSize.width}
            height={windowSize.height}
            recycle={false}
            numberOfPieces={300}
          />
        )}
      </AnimatePresence>

      <motion.h1
        className="text-5xl font-bold mb-4"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        👋 Hi, I'm <span className="text-blue-400">Iraguha Jean Aime</span>
      </motion.h1>

      <motion.p
        className="text-lg mb-8 max-w-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        I'm a passionate Software Engineer who loves building full-stack web
        applications and exploring modern technologies like React, Node.js,
        Python, and Blockchain.
      </motion.p>

      <motion.div
        className="flex gap-6 mb-8 text-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <a href="https://github.com/jeanaimeiraguha" target="_blank">
          <FaGithub className="hover:text-gray-400 transition" />
        </a>
        <a
          href="https://www.linkedin.com/in/iraguha-jean-aime-77a13b318/"
          target="_blank"
        >
          <FaLinkedin className="hover:text-blue-400 transition" />
        </a>
        <a href="mailto:jeanaimeiraguha@gmail.com">
          <FaEnvelope className="hover:text-red-400 transition" />
        </a>
        <FaVolumeUp
          onClick={playAudio}
          className="cursor-pointer hover:text-green-400 transition"
        />
        <audio ref={audioRef} src="/intro.mp3" preload="auto" />
      </motion.div>

      <motion.div
        className="flex flex-wrap justify-center gap-6 mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        {techStack.map(({ icon: Icon, color }, i) => (
          <motion.div
            key={i}
            className="text-4xl"
            whileHover={{ scale: 1.2 }}
            style={{ color }}
          >
            <Icon />
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="absolute bottom-6 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <Download className="animate-bounce text-blue-400" />
        <ChevronDown className="animate-bounce text-gray-400" />
      </motion.div>
    </section>
  );
};

export default Home;
