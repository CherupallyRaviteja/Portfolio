import { motion } from "motion/react";
import { projectContainer, projectCard } from "../lib/animations";

function Projects() {
  const projects = [
   {
  title: "Hierarchical Hybrid RAG System",
  desc: "Developed a hierarchical Retrieval-Augmented Generation (RAG) application using document-level and chunk-level retrieval to identify relevant information from uploaded PDF documents. Implemented summary-based document selection followed by hybrid semantic and keyword retrieval, with cross-encoder reranking for improved relevance. Integrated Gemini embeddings and Groq LLMs to generate context-grounded responses with document and page references. Evaluated the system across 50 test queries, achieving 92% answer accuracy, 94% Hit Rate, and 92% Recall.",
  tech: [
    "Python",
    "FastAPI",
    "React",
    "PostgreSQL",
    "pgvector",
    "Gemini API",
    "Groq API",
    "LangChain",
    "Sentence Transformers"
  ],
  link: "https://github.com/CherupallyRaviteja/Hierarchical_Hybrid_RAG"
},
{
  title: "Hospital Receptionist Voice Agent",
  desc: "Developed an AI-powered voice assistant to automate hospital appointment booking, cancellation, updating, and searching through natural voice interactions. Integrated Silero VAD and Faster-Whisper for voice activity detection and speech-to-text transcription. Implemented LLM-based intent classification, information extraction, and tool calling using Groq API to execute appointment management operations. Integrated MongoDB for persistent data storage and Piper TTS for offline speech generation, achieving an average response generation latency of 1.24 seconds.",
  tech: [
    "Python",
    "FastAPI",
    "Faster-Whisper",
    "Silero VAD",
    "Groq API",
    "MongoDB",
    "Docker",
    "Piper TTS",
    "Tool Calling",
    "LangSmith"
  ],
  link: "https://github.com/CherupallyRaviteja/Hospital_Receptionist"
},
{
  title: "AI-Powered E-commerce Assistant",
  desc: "Built an LLM-powered e-commerce assistant capable of handling natural-language queries related to product information, customer data, shopping cart operations, orders, and website policies. Designed a planner-based workflow to classify incoming queries into four categories and route them to appropriate processing flows. Implemented dynamic product filtering and conversational memory to support context-aware, multi-turn interactions. Deployed the FastAPI backend on Render and React frontend on Vercel.",
  tech: [
    "Python",
    "FastAPI",
    "React",
    "PostgreSQL",
    "LangChain",
    "Gemini API",
    "Groq API",
    "REST APIs",
    "Render",
    "Vercel"
  ],
  link: "https://github.com/CherupallyRaviteja/ECommerce-Website-Chatbot"
},
    {
      title: "AI Trip Planner",
      desc: "Built an AI travel assistant that generates personalized itineraries based on destination, budget, duration, and user preferences. Implemented memory-based conversations to retain user preferences and provide contextual travel recommendations. Integrated real-time weather information and external APIs to enhance itinerary planning. Developed a responsive React frontend and deployed the application using Vercel and Render. ",
      tech: ["Python", "FastAPI", "React", "Gemini API", "OpenWeather API", "JSON"],
      link : "https://github.com/CherupallyRaviteja/Trip-Planner"
    },   
    {
      title: "Chatbot System for College Information Management",
      desc: "Developed a chatbot that answers student queries related to college information and academic resources. The system uses NLP techniques to understand questions and retrieve relevant information from a structured knowledge base.",
      tech: ["Python","NLP","LangChain","Ollama","Vector Database","BeautifulSoup"],
      link : "https://github.com/CherupallyRaviteja/College-Chatbot"
    },
    {
      title: "Cursor Control Using Hand Gestures",
      desc: "Implemented a computer vision system that allows users to control the mouse cursor using hand gestures detected through a webcam. The system translates gestures into actions like cursor movement, clicking, and scrolling.",
      tech: ["Python","OpenCV","MediaPipe","NumPy","PyAutoGUI","Computer Vision"],
      link : "https://github.com/CherupallyRaviteja/cursor--control"
    }
  ]

  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
  className="text-3xl font-bold text-black mb-12 text-center"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
  PROJECTS
</motion.h2>

<motion.div
  className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
  variants={projectContainer}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.2 }}
>
  {projects.map((project) => (
    <motion.a
      key={project.title}
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      variants={projectCard}
      whileHover={{
        y: -10,
        scale: 1.04,
      }}
      transition={{
        type: "spring",
        stiffness: 250,
        damping: 18,
      }}
      className="group"
    >
      <div
        className="
          h-full min-h-[420px]
          p-6
          border border-gray-800
          rounded-xl
          bg-black
          transition-all duration-300
          hover:border-blue-500
          hover:shadow-2xl
          hover:shadow-blue-500/20
        "
      >
        <h3 className="text-xl font-semibold mb-4 text-white text-center">
          {project.title}
        </h3>

        <p className="text-gray-400 text-sm leading-relaxed mb-5 text-justify">
          {project.desc}
        </p>

        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-xs px-3 py-1 bg-blue-500/20 text-blue-400 rounded-md"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.a>
  ))}
</motion.div>
      </div>     
    </section>
  )
}
export default Projects