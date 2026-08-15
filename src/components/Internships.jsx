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
      desc: "Developed AI-powered applications using Python, FastAPI, and REST APIs for real-world use cases. Built and integrated Generative AI solutions using LLMs for intelligent query processing. Implemented RAG pipelines with document processing, embeddings, and semantic search. Designed and tested backend APIs, integrating AI models with frontend applications. ",
      certificate :certificate,
      logo : Augurlogo
    },
   {
      company: "National Informatics Centre (NIC)",
      role: "AI/ML Intern",
      duration: "4 Months",
      months: "Nov 2025 - Feb 2026",
      desc: "Developed an Agentic Hybrid RAG System using Python, NLP, OCR, PostgreSQL, and LLMs. Implemented hybrid retrieval, semantic search, embedding generation, and context-aware response generation. Integrated scalable document processing and vector storage pipelines for intelligent document querying.",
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