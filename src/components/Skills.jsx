import { motion } from "motion/react";
import { staggerContainer, flipCard } from "../lib/animations";
function Skills() {
  const skills = [
 {
  title: "Programming Languages",
  items: ["Python", "Java", "JavaScript", "C Language", "Ruby"]
},
{
  title: "AI & Machine Learning",
  items: [
    "Machine Learning",
    "Natural Language Processing",
    "Generative AI",
    "Retrieval-Augmented Generation",
    "Agentic AI",
    "AI Agents",
    "Prompt Engineering",
    "Large Language Models",
    "LLM Evaluation"
  ]
},
{
  title: "Frameworks & Libraries",
  items: [
    "FastAPI",
    "Flask",
    "LangChain",
    "LangGraph",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "NLTK",
    "PyTorch"
  ]
},
{
  title: "LLMs & AI Technologies",
  items: ["Google Gemini API", "Groq API", "Ollama"]
},
{
  title: "Databases & Vector Search",
  items: [
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "pgvector",
    "FAISS",
    "Neo4j"
  ]
},
{
  title: "Frontend & Web Technologies",
  items: [
    "React",
    "REST APIs",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Bootstrap"
  ]
},
{
  title: "Cloud & DevOps",
  items: ["AWS", "Docker", "Git", "GitHub", "Git Bash"]
},
{
  title: "AI Development & Monitoring Tools",
  items: [
    "LangSmith",
    "Pipedream",
    "Google Colab",
    "Tableau",
    "ChatGPT",
    "Claude"
  ]
}
]



  return (
    <section id="skills" className="py-24 bg-black">
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          className="text-3xl font-bold text-white mb-12 text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          SKILLS
        </motion.h2>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          style={{ perspective: 1200 }}
        >
          {skills.map((skill, index) => (
  <motion.div
    key={skill.title}
    initial={{
      opacity: 0,
      rotateY: -90,
      scale: 0.9,
    }}
    whileInView={{
      opacity: 1,
      rotateY: 0,
      scale: 1,
    }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{
      duration: 0.8,
      delay: index * 0.18, // Increase to 0.25 for a slower cascade
      ease: "easeOut",
    }}
    style={{
      transformStyle: "preserve-3d",
      perspective: 1200,
    }}
    className="p-6 border border-gray-800 rounded-xl bg-[#111] hover:border-blue-500 cursor-pointer"
  >
    <h3 className="text-xl font-semibold mb-4 text-white">
      {skill.title}
    </h3>

    <ul className="space-y-2 text-gray-400">
      {skill.items.map((item) => (
        <li key={item}>• {item}</li>
      ))}
    </ul>
  </motion.div>
))}
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;