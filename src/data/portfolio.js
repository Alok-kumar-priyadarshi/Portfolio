export const skills = [
  { name: "React", level: 92, category: "frontend", icon: "Atom" },
  { name: "Tailwind CSS", level: 90, category: "frontend", icon: "Wand" },
  // { name: 'Vue.js', level: 75, category: 'frontend', icon: 'Code' },
  // { name: 'Node.js', level: 85, category: 'backend', icon: 'Server' },
  { name: "FastAPI", level: 90, category: "backend", icon: "Cpu" },
  { name: "PostgreSQL", level: 71, category: "backend", icon: "Database" },
  { name: "MongoDB", level: 48, category: "backend", icon: "Database" },
  { name: "FAISS", level: 72, category: "backend", icon: "Database" },
  // { name: 'Docker', level: 75, category: 'tools', icon: 'Container' },
  { name: "Python", level: 90, category: "lang", icon: "Cpu" },
  { name: "C++", level: 90, category: "lang", icon: "Cpu" },
  // { name: 'AWS', level: 70, category: 'tools', icon: 'Cloud' },
  { name: "Figma", level: 80, category: "design", icon: "PenTool" },
  { name: "LangChain", level: 75, category: "genai", icon: "Cpu" },
  { name: "HuggingFace", level: 55, category: "genai", icon: "Database" },
  { name: "LangGraph", level: 30, category: "genai", icon: "Cpu" },
  { name: "DSA", level: 80, category: "other", icon: "Brain" },
  { name: "System Design", level: 30, category: "other", icon: "Component" },
];

export const projects = [
  {
    id: 1,
    title: "StockSense",
    description:
      "Developed a multi-agent financial intelligence system that analyzes real-time news and predicts its potential impact on stock behavior using LLM-based reasoning.",
    tech: ["Streamlit", "LangChain", "HuggingFace", "FAISS"],
    image: "https://raw.githubusercontent.com/Alok-kumar-priyadarshi/StockSense-Agent-backend/refs/heads/main/screenshots/image1.png",
    liveUrl: "https://alok-stocksense-agent-123.streamlit.app/",
    githubUrl:
      "https://github.com/Alok-kumar-priyadarshi/StockSense-Agent-backend",
  },
  {
    id: 2,
    title: "Real-Time Social Platform",
    description:"Built a full-stack social media platform supporting real-time chat, media sharing, and user interactions using WebSockets.",
    tech: ["FastAPI", "PostgreSQL", "React.js", "Tailwind" , "Redis"],
    image:"https://raw.githubusercontent.com/Alok-kumar-priyadarshi/social_media/refs/heads/main/screenshots/feed.png",
    liveUrl: "https://social-media-eight-brown.vercel.app/signup",
    githubUrl: "https://github.com/Alok-kumar-priyadarshi/social_media",
  },
  {
    id: 3,
    title: "Multi-Source Conversational RAG Assistant",
    description:
      "Developed a multi-source conversational RAG assistant capable of processing PDFs, URLs, and YouTube transcripts to generate context-aware responses using LLM-based reasoning.",
    tech: ["React.js", "FastAPI", "LangChain", "FAISS"],
    image:"https://raw.githubusercontent.com/Alok-kumar-priyadarshi/MultiRAG/refs/heads/main/screenshots/image2.png",
    liveUrl: "https://multi-rag.vercel.app/",
    githubUrl: "https://github.com/Alok-kumar-priyadarshi/MultiRAG",
  },
  {
    id: 4,
    title: "AI-Interview-Platform",
    description:
      "Practice mock interviews with an AI interviewer that talks to you. Upload your resume → get a tailored interview → answer by voice or text → receive a scored report with strengths, weaknesses, and a personalized plan.",
    tech: ["React.js","FastAPI","GROQ","PostgreSQL"],
    image:"https://raw.githubusercontent.com/Alok-kumar-priyadarshi/AI-Interview-Platform/refs/heads/main/images/dashboard.png",
    liveUrl: "https://ai-interview-platform-eosin.vercel.app/",
    githubUrl: "https://github.com/Alok-kumar-priyadarshi/AI-Interview-Platform",
  },
  {
    id: 5,
    title: "GYM-Vision-AI",
    description:
      "Developed an AI-powered fitness coaching platform featuring real-time pose tracking for 25+ exercises using MediaPipe, with AI-based workout planning and exercise form validation.",
    tech: ["React.js","FastAPI","GROQ","PostgreSQL"],
    image:"https://raw.githubusercontent.com/Alok-kumar-priyadarshi/GYMVisionAI/refs/heads/main/images/image5.png",
    liveUrl: "https://gym-vision-ai-ten.vercel.app/",
    githubUrl: "https://github.com/Alok-kumar-priyadarshi/GYMVisionAI",
  },
];
