import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Atom, FileCode, Triangle, Wand, Code, Server, Cpu, Database,
  Share, Container, GitBranch, Cloud, Palette, PenTool , Brain , Component 
} from 'lucide-react';
import { skills } from '../data/portfolio';
import './Skills.css';

const iconMap = {
  Atom, FileCode, Triangle, Wand, Code, Server, Cpu, Database,
  Share, Container, GitBranch, Cloud, Palette, PenTool , Brain , Component 
};

const categories = {
  backend: { label: 'Backend', color: '#22d3ee' },
  genai: { label: 'GenAI', color: '#6795f7' },
  frontend: { label: 'Frontend', color: '#6366f1' },
  design: { label: 'Design', color: '#a855f7' },
  lang: { label: 'Programming Languages', color: '#f472b6' },
  other: { label: 'Other Skills', color: '#6795f7' },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="section skills-section">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, x: -50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        Skills & Expertise
      </motion.h2>

      <motion.div
        ref={ref}
        className="skills-grid"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {Object.entries(categories).map(([key, cat]) => (
          <div key={key} className="skill-category">
            <h3 className="category-title" style={{ '--cat-color': cat.color }}>
              {cat.label}
            </h3>
            <motion.div className="skills-list" variants={containerVariants}>
              {skills
                .filter(s => s.category === key)
                .map(skill => {
                  const IconComponent = iconMap[skill.icon];
                  return (
                    <motion.div
                      key={skill.name}
                      className="skill-card"
                      variants={itemVariants}
                      whileHover={{ scale: 1.03, boxShadow: `0 0 25px ${cat.color}40` }}
                    >
                      <div className="skill-header">
                        {IconComponent && <IconComponent size={20} style={{ color: cat.color }} />}
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-level">{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <motion.div
                          className="skill-progress"
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{ duration: 1, delay: 0.3 }}
                          style={{ background: `linear-gradient(90deg, ${cat.color}, ${cat.color}aa)` }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
            </motion.div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
