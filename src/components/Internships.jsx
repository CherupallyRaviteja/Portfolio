import NIClogo from "../assets/NIC.png"
import Augurlogo from "../assets/Augur.png"
import certificate from "../assets/Certificates/NIC Certificate.jpeg"

import { motion } from "motion/react";
import { internshipLeft, internshipRight } from "../lib/animations";

function Internships() {

  const internships = [
    {
      company: "Aguru Cyber X",
      role: "AI/ML Intern",
      duration: "1 Month",
      months: "June 2026 - July 2026",
      desc: "Built 2 end-to-end Generative AI applications using Python, FastAPI, React, and LLMs, integrating intelligent query processing, automated data retrieval, and context-aware response generation. Designed an E-commerce assistant that classifies natural-language queries into four categories: product data, customer data, policy data, and general user queries. Established category-based routing and tool calling to retrieve relevant information from a structured JSON database, leveraging Gemini 2.5 Flash to generate context-aware responses. Developed an AI-powered Trip Planner that uses Gemini 2.5 Flash to generate personalized travel itineraries based on destination, budget, trip duration, and user preferences. Integrated OpenWeather and Pexels APIs to incorporate real-time weather information and destination imagery into travel recommendations.",
      certificate :certificate,
      logo : Augurlogo
    },
   {
      company: "National Informatics Centre (NIC)",
      role: "AI/ML Intern",
      duration: "4 Months",
      months: "Nov 2025 - Feb 2026",
      desc: "Worked on an Offline Agentic Hybrid RAG system supporting PDF, DOCX, and OCR-based document ingestion for intelligent querying of unstructured data using Python, PostgreSQL, NLP, and Ollama (Gemma 2B). Redesigned the retrieval pipeline into a 3-stage retrieval architecture combining document-level selection, hybrid retrieval (vector search + keyword search), and cross-encoder reranking to improve retrieval relevance. Reduced response latency by approximately 42% through a two-stage hierarchical retrieval strategy. Evaluated retrieval performance, achieving 92% Hit Rate, and 90% Recall across the test dataset.",
      certificate :certificate,
      logo : NIClogo
    } 
  ]

return (
  <section id="internships" className="py-24 bg-[#000000]">
    <div className="max-w-5xl mx-auto px-6">

      <motion.h2
        className="text-3xl font-bold text-center mb-14 text-white"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        WORK EXPERIENCE
      </motion.h2>

      <div className="space-y-8">

        {internships.map((item, index) => (
          <motion.a
            key={item.company}
            href={item.certificate}
            target="_blank"
            rel="noopener noreferrer"
            initial={{
              opacity: 0,
              x: index % 2 === 0 ? -80 : 80,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
            whileHover={{
              y: -8,
              scale: 1.02,
            }}
            className="block"
          >
            <div
              className="
                bg-white
                border border-[#2A2A2A]
                rounded-3xl
                p-8
                hover:bg-[#cfcfcf]
                transition-all duration-300
              "
            >

              <div className="flex flex-col md:flex-row md:items-center gap-2">
                <span>
                  <img
                    src={item.logo}
                    alt="Logo"
                    className="w-26 h-16"
                  />
                </span>

                <div>
                  <h3 className="text-2xl font-semibold text-black">
                    {item.company}
                  </h3>

                  <h6 className="text-[#4b4b4b] leading-relaxed mb-2">
                    Hyderabad, Telangana, India
                  </h6>
                </div>
              </div>

              <p className="text-lg text-black mb-2">
                {item.role} | {item.months}
              </p>

              <p className="text-[#4b4b4b] leading-relaxed">
                {item.desc}
              </p>

            </div>
          </motion.a>
        ))}

      </div>

    </div>
  </section>
)
}
export default Internships;