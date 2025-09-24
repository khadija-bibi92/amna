"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function KnowledgeHub() {
  return (
    <main className="bg-gray-50 text-gray-900">
      {/* Navbar */}
      <header className="bg-white/80 backdrop-blur shadow-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-extrabold text-blue-700 italic">📘 KnowledgeHub</h1>
          <ul className="flex gap-6 text-lg italic">
            <li><Link href="#home" className="hover:text-blue-600">Home</Link></li>
            <li><Link href="#about" className="hover:text-blue-600">About</Link></li>
            <li><Link href="#services" className="hover:text-blue-600">Resources</Link></li>
            <li><Link href="#contact" className="hover:text-blue-600">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero / Home Section */}
      <section id="home" className="relative h-[70vh] flex items-center justify-center text-center text-white">
        <Image src="/library.jpg" alt="Library Banner" layout="fill" objectFit="cover" className="z-[-1]" />
        <div className="bg-black/50 p-8 rounded-xl">
          <motion.h2
            className="text-5xl font-extrabold italic mb-4"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Welcome to Knowledge Hub
          </motion.h2>
          <p className="text-lg italic mb-6 max-w-xl mx-auto">
            A place to learn, explore and grow with books, courses, and articles.
          </p>
          <a href="#services" className="bg-white text-blue-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
            Explore Resources
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold italic text-blue-700 mb-6">About Us</h2>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div whileHover={{ scale: 1.05 }}>
            <Image src="/d.jpg" alt="About KnowledgeHub" width={500} height={300} className="rounded-xl shadow-lg" />
          </motion.div>
          <p className="text-lg italic text-gray-700 text-left">
            KnowledgeHub is a digital platform where students, teachers, and professionals
            can access valuable resources. Our mission is to create an online library of
            knowledge that inspires learning and growth.
          </p>
        </div>
      </section>

      {/* Resources / Services Section */}
      <section id="services" className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold italic text-blue-700 mb-12">Our Resources</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { src: "/c.jpg", title: "Online Courses", desc: "Interactive video lectures and assignments." },
            { src: "/b.jpg", title: "Articles", desc: "Read the latest research and knowledge blogs." },
            { src: "/a.jpg", title: "Digital Library", desc: "Access thousands of e-books and study material." },
          ].map((res, i) => (
            <motion.div
              key={i}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition"
              whileHover={{ scale: 1.05 }}
            >
              <Image src={res.src} alt={res.title} width={300} height={200} className="rounded-md mx-auto" />
              <h3 className="text-xl font-semibold italic text-blue-700 mt-4">{res.title}</h3>
              <p className="text-gray-600 italic mt-2">{res.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-3xl font-bold italic text-blue-700 mb-6">Contact Us</h2>
        <form className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border p-2 rounded-md" />
          <input type="email" placeholder="Your Email" className="w-full border p-2 rounded-md" />
          <textarea placeholder="Your Message" className="w-full border p-2 rounded-md"></textarea>
          <button className="bg-blue-700 text-white px-6 py-2 rounded-full hover:bg-blue-800 transition">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-blue-700 py-6 text-center text-white">
        <p className="italic">© 2025 KnowledgeHub. Empowering minds through knowledge.</p>
      </footer>
    </main>
  );
}
