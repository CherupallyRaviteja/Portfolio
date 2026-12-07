import ML from "../assets/Certificates/NPTEL ML.jpeg"
import AI from "../assets/Certificates/AI Fundamentals.jpg"
import Java from "../assets/Certificates/NPTEL Java.jpeg"
import Python from "../assets/Certificates/Udemy Python.jpg"
import googleCloud from "../assets/google-cloud-logo.png";
import mongoDB from "../assets/mongodb_logo.png";
import ibm from "../assets/IBM_logo.png";
import nptel from "../assets/NPTEL_logo.png";
import udemy from "../assets/udemy_logo.png";
import { motion } from "motion/react";
import { flipCard, staggerContainer } from "../lib/animations";
function Courses() {

  const courses = [
    {
      title: "Ultimate AWS Certified Solutions Architect Associate 2027 - (Currently Learning)",
      platform: "UDEMY",
      logo :  udemy,
      certificate_url : ""

    },
     {
      title: "Prompt Design in Vertex AI",
      platform: "Google Cloud",
      logo :  googleCloud,
      certificate_url : "https://www.credly.com/badges/5525b635-9d1a-4336-b493-6725e9735758/public_url"
    }, 
    {
      title: "Applying AI Principles with Google Cloud",
      platform: "Google Cloud",
      logo :  googleCloud,
      certificate_url : "https://www.skills.google/public_profiles/434dc847-8942-4335-8b83-3589a0c1c674/badges/25475887"
    }, 
    {
      title: "CRUD Operations in MongoDB",
      platform: "MongoDB",
      logo :  mongoDB,
      certificate_url : "https://www.credly.com/badges/fc1b0a77-9073-42a1-baf1-5aa93096fa4c/public_url"
    }, 
    {
      title: "Indexing Design in MongoDB",
      platform: "MongoDB",
      logo :  mongoDB,
      certificate_url : "https://www.credly.com/badges/99ae1be9-7593-4c32-bd13-0d9131094355/public_url"
    },
    {
      title: " AI Fundamentals",
      platform: "IBM",
      logo :  ibm,
      certificate_url : "https://www.credly.com/badges/def64f72-4417-41f8-af40-057b2b84f2e7/public_url"
    },
    {
      title: "Machine Learning",
      platform: "NPTEL",
      logo :  nptel,
      certificate_url : "https://1drv.ms/i/c/ea59668f4a0a7445/IQCz3rGYS322SaSibcSa5l6uAarcJKQiA4UiAMt7xbnVDPo?e=6gsV07"
    },
    {
      title: "Programming in Java",
      platform: "NPTEL",
      logo :  nptel,
      certificate_url : "https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs110/Course/NPTEL25CS110S45820541210437847.pdf"
    },
    {
      title: "100 Days Python Bootcamp",
      platform: "Udemy",
      logo :  udemy,
      certificate_url : "https://www.udemy.com/certificate/UC-cdc474d6-fb9e-4a99-b8aa-bff277d02659/"
    },
 ]



return (
  <section id="courses" className="py-24 bg-[#fafafa]">
    <div className="max-w-6xl mx-auto px-6">

      <motion.h2
        className="text-3xl font-bold text-center mb-14 text-black"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        COURSES & CERTIFICATIONS
      </motion.h2>

      <motion.div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        style={{ perspective: 1200 }}
      >
        {courses.map((course, index) => (
  <motion.a
    key={course.title}
    href={course.certificate_url}
    target="_blank"
    rel="noopener noreferrer"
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
      delay: index * 0.18, // Increase to 0.25 for slower sequential flip
      ease: "easeOut",
    }}
    style={{
      transformStyle: "preserve-3d",
      perspective: 1200,
    }}
    className="block"
  >
    <div
      className="
        bg-black
        border border-[#2A2A2A]
        rounded-3xl
        p-6
        hover:border-blue-300
        transition
      "
    >
      <div className="flex items-center gap-4 mb-5">
        <img
          src={course.logo}
          alt={course.platform}
          className="w-12 h-12 object-contain bg-white rounded-xl p-2"
        />

        <div>
          <h3 className="text-xl font-semibold text-white">
            {course.title}
          </h3>

          <p className="text-[#A3A3A3]">
            {course.platform}
          </p>
        </div>
      </div>
    </div>
  </motion.a>
))}
      </motion.div>

    </div>
  </section>
);
}

export default Courses;