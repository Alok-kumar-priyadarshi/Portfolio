import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import './Hero.css';
import resumePdf from '../assets/resume.pdf';

const roles = ['Full Stack Developer', 'GenAI Developer', 'Creative Coder'];

export default function Hero() {
  const [displayedText, setDisplayedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);
  const typingSpeed = useRef(150);
  const pauseDuration = useRef(2000);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const type = () => {
      if (!isDeleting) {
        setDisplayedText(currentRole.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);

        if (charIndex + 1 >= currentRole.length) {
          setTimeout(() => setIsDeleting(true), pauseDuration.current);
        }
      } else {
        setDisplayedText(currentRole.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);

        if (charIndex - 1 <= 0) {
          setIsDeleting(false);
          setRoleIndex(prev => (prev + 1) % roles.length);
          setCharIndex(0);
        }
      }
    };

    const timeout = setTimeout(type, isDeleting ? typingSpeed.current / 2 : typingSpeed.current);
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  const handleResumeDownload = () => {
    const link = document.createElement('a');
    link.href = resumePdf;
    link.download = 'Alok_Kumar_Priyadarshi_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="badge-dot"></span>
          Available for work
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Hi, I'm <span className="gradient-text">Alok Kumar Priyadarshi</span>
        </motion.h1>

        <motion.div
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <span className="typewriter">{displayedText}</span>
          <span className="cursor">|</span>
        </motion.div>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          I craft digital experiences that blend creativity with functionality.
          Specializing in building modern web applications and GenAI applications that users love.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.a
            href="#projects"
            className="btn btn-primary"
            whileHover={{ scale: 1.05, boxShadow: 'var(--shadow-primary)' }}
            whileTap={{ scale: 0.95 }}
          >
            View Projects
            <ArrowRight size={18} />
          </motion.a>
          <motion.button
            onClick={handleResumeDownload}
            className="btn btn-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download size={18} />
            Resume
          </motion.button>
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <motion.div
          className="scroll-dot"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
}
