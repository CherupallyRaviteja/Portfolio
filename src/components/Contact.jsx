import { motion } from "motion/react";
import { staggerContainer, staggerItem } from "../lib/animations";
import email from "../assets/email.jpg"
import github from "../assets/github.svg"
import linkedin from "../assets/linkedin-1.svg"
function Contact() {
  const contacts = [
    {
      name: "Email",
      link: "https://mail.google.com/mail/?view=cm&fs=1&to=cherupellyraviteja2005@gmail.com",
      icon: email,
      label: "cherupellyraviteja2005"
    },
    {
      name: "GitHub",
      link: "https://github.com/CherupallyRaviteja",
      icon: github,
      label: "CherupallyRaviteja"
    },
    {
      name: "LinkedIn",
      link: "https://www.linkedin.com/in/raviteja-cherupally",
      icon: linkedin,
      label: "raviteja-cherupally"
    }
  ]



return (
  <section id="contact" className="py-24 bg-black">
    <div className="max-w-5xl mx-auto px-6">

      <motion.h2
        className="text-3xl font-bold text-white text-center mb-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        CONTACT
      </motion.h2>

      <motion.div
        className="grid md:grid-cols-3 gap-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {contacts.map((c) => (
          <motion.a
            key={c.name}
            href={c.link}
            variants={staggerItem}
            whileHover={{
              y: -8,
              scale: 1.03,
            }}
            transition={{
              type: "spring",
              stiffness: 250,
              damping: 18,
            }}
            className="flex items-center gap-4 p-6 border border-gray-800 rounded-xl hover:border-blue-500"
          >
            <div className="bg-white rounded-lg p-2">
              <img
                src={c.icon}
                alt={c.name}
                className="w-8 h-8"
              />
            </div>

            <div>
              <p className="font-semibold text-white">{c.name}</p>
              <p className="text-sm text-gray-400">{c.label}</p>
            </div>
          </motion.a>
        ))}
      </motion.div>

    </div>
  </section>
);
}

export default Contact