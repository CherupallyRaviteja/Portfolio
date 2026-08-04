import { motion } from "motion/react";
import { fadeUp } from "../lib/animations";

function About() {
  return (
    <section id="about" className="py-24 max-w-5xl mx-auto px-6">

      <motion.h2
        className="text-3xl font-bold mb-6 text-black"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        ABOUT ME
      </motion.h2>

      <motion.p
        className="text-[#272626] text-lg leading-relaxed text-justify"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        AIML engineering student seeking part-time work experience while
        pursuing academic studies. Eager to contribute to an organization
        that supports professional growth, leadership development, and
        continuous learning. Committed to acquiring new skills and securing
        a meaningful role that aligns with my values and passions.
        Interested in building intelligent systems and solving real-world
        problems using AI.
      </motion.p>

    </section>
  );
}

export default About;