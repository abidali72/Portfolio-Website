"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { FiExternalLink, FiGithub } from "react-icons/fi";

const categories = ["All", "Web", "Design", "Branding", "Marketing"];

const projects = [
  {
    title: "Quantum Finance Platform",
    category: "Web",
    description:
      "A next-generation financial analytics platform with real-time data visualization and AI-powered insights.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    tags: ["React", "Node.js", "AI"],
  },
  {
    title: "Luxe Retail Experience",
    category: "Design",
    description:
      "Complete UI/UX redesign for a luxury fashion brand, focusing on immersive product discovery.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80",
    tags: ["Figma", "Prototyping", "Design System"],
  },
  {
    title: "EcoBrand Identity",
    category: "Branding",
    description:
      "Comprehensive brand identity for a sustainable lifestyle company, from logo to brand guidelines.",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&q=80",
    tags: ["Logo Design", "Brand Strategy", "Guidelines"],
  },
  {
    title: "GrowthEngine Marketing",
    category: "Marketing",
    description:
      "Data-driven marketing campaign that increased client revenue by 300% in 6 months.",
    image:
      "https://images.unsplash.com/photo-1553729459-afe8f2e0a5cf?w=600&q=80",
    tags: ["SEO", "PPC", "Analytics"],
  },
  {
    title: "HealthConnect App",
    category: "Web",
    description:
      "A telemedicine platform connecting patients with healthcare providers through video consultations.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
    tags: ["Next.js", "WebRTC", "Healthcare"],
  },
  {
    title: "Artisan Marketplace",
    category: "Design",
    description:
      "E-commerce platform design for handmade crafts with an emphasis on storytelling and community.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    tags: ["UX Research", "E-commerce", "Mobile"],
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="relative py-24 lg:py-32 bg-white dark:bg-navy"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-blue-500 uppercase tracking-widest">
              Our Portfolio
            </span>
            <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white">
              Featured Projects
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Explore our latest work showcasing innovative solutions across
              industries.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/20"
                    : "glass text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative rounded-2xl overflow-hidden glass border border-slate-200 dark:border-slate-700"
              >
                <div className="relative h-56 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                      <FiExternalLink size={14} />
                    </button>
                    <button className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors">
                      <FiGithub size={14} />
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs font-medium rounded-full bg-blue-500/10 text-blue-500 dark:bg-blue-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
