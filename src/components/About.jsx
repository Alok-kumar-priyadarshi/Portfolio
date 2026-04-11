import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { MapPin, Calendar, Award, Code2, Coffee } from "lucide-react";
import "./About.css";
import profileImg from "../assets/image.jpg";

// const stats = [
//   { icon: Calendar, value: 5, suffix: "+", label: "Years Experience" },
//   { icon: Code2, value: 50, suffix: "+", label: "Projects Completed" },
//   { icon: Award, value: 12, suffix: "", label: "Awards Won" },
//   { icon: Coffee, value: 999, suffix: "+", label: "Cups of Coffee" },
// ];

const timeline = [
  {
    year: "2024",
    title: "Senior Full Stack Developer",
    company: "Nebula Tech",
    description:
      "Leading development of enterprise analytics platform serving 500+ clients.",
  },
  {
    year: "2022",
    title: "Full Stack Developer",
    company: "Quantum Labs",
    description:
      "Built decentralized finance applications with focus on user experience.",
  },
  {
    year: "2020",
    title: "Frontend Developer",
    company: "Echo Digital",
    description: "Developed responsive web applications and design systems.",
  },
  {
    year: "2019",
    title: "Junior Developer",
    company: "Mesh Solutions",
    description:
      "Started professional career building REST APIs and React components.",
  },
];

function Counter({ value, suffix, icon: Icon, label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div ref={ref} className="stat-card" whileHover={{ scale: 1.05 }}>
      <Icon size={28} className="stat-icon" />
      <motion.div
        className="stat-value"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
        >
          {isInView ? value : 0}
        </motion.span>
        {suffix}
      </motion.div>
      <div className="stat-label">{label}</div>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="about" className="section about-section" ref={ref}>
      <div className="about-container">
        <motion.div
          className="about-image"
          initial={{ opacity: 0, x: -60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="image-wrapper">
            <img src={profileImg} alt="Alok Kumar Priyadarshi" />
            <div className="image-border" />
          </div>
        </motion.div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="section-title">About Me</h2>
          <p className="about-text">
            I'm Alok Kumar Priyadarshi, a Computer Science student and aspiring
            software engineer with a strong focus on backend development, AI/ML,
            and Generative AI. I enjoy building scalable applications and
            solving real-world problems through code. Currently, I’m working
            with technologies like FastAPI, Python, LangChain, and modern AI frameworks
            while continuously improving my understanding of system design and
            data-driven development. 
          </p>
          <p className="about-text">
            I’m passionate about creating efficient,
            user-centric solutions and constantly pushing myself to learn,
            build, and grow as a developer.
          </p>

          <div className="about-info">
            <div className="info-item">
              <MapPin size={18} />
              <span>Greater Noida, Uttar Pradesh</span>
            </div>
          </div>

          {/* statistics menu bar */}

          {/* <motion.div className="stats-grid" style={{ y }}>
            {stats.map((stat, i) => (
              <Counter key={i} {...stat} />
            ))}
          </motion.div> */}

        </motion.div>
      </div>

      {/* Experience Timeline */}

      {/* <motion.div
        className="timeline"
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <h3 className="timeline-title">Experience</h3>
        <div className="timeline-items">
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              className="timeline-item"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
            >
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-content">
                <h4>{item.title}</h4>
                <span className="timeline-company">{item.company}</span>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div> */}
    </section>
  );
}
