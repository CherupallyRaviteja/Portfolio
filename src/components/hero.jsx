import pic from "../assets/Profile Pic.jpeg"
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 py-10">

      <motion.img
        src={pic}
        className="w-72 h-72 rounded-full object-cover border border-white/10 shadow-2xl mb-8 mt-24 hover:scale-[1.02] transition duration-500"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
      />

      <motion.h1
        className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-black"
        initial={{ opacity: 0}}
        animate={{ opacity: 1}}
        transition={{ delay: 0.2, duration: 0.7 }}
      >
        AI / ML Engineer
      </motion.h1>

      <motion.p
        className="text-[#201f1f] max-w-2xl text-lg leading-relaxed mb-8"
        initial={{ opacity: 0}}
        animate={{ opacity: 1}}
        transition={{ delay: 0.4, duration: 0.7 }}
      >
        Passionate and focused on designing and developing practical AI-driven
        solutions for real-world problems.
      </motion.p>

      <motion.button
        className="px-8 py-3 rounded-xl bg-black text-white hover:bg-gray-500 transition duration-300 font-medium"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.7 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <a
          href="https://github.com/CherupallyRaviteja"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Projects
        </a>
      </motion.button>

    </section>
  );
}