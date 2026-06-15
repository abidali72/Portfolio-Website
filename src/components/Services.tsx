"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import {
  FiCode,
  FiPenTool,
  FiTrendingUp,
  FiSmartphone,
  FiSearch,
  FiBarChart,
} from "react-icons/fi";

const services = [
  {
    icon: FiCode,
    title: "Web Development",
    description:
      "Custom web applications and platforms built with cutting-edge technologies for optimal performance and scalability.",
    gradient: "from-blue-500 to-blue-600",
  },
  {
    icon: FiPenTool,
    title: "UI/UX Design",
    description:
      "User-centered design that creates intuitive, beautiful interfaces and seamless user experiences across all devices.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: FiTrendingUp,
    title: "Brand Strategy",
    description:
      "Comprehensive branding solutions that define your identity, tell your story, and connect with your audience.",
    gradient: "from-cyan-500 to-teal-500",
  },
  {
    icon: FiSmartphone,
    title: "Mobile Apps",
    description:
      "Native and cross-platform mobile applications that deliver exceptional experiences on iOS and Android.",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: FiSearch,
    title: "SEO Optimization",
    description:
      "Data-driven SEO strategies that improve visibility, drive organic traffic, and boost search engine rankings.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: FiBarChart,
    title: "Digital Marketing",
    description:
      "Targeted marketing campaigns that leverage data analytics to maximize ROI and grow your online presence.",
    gradient: "from-indigo-500 to-purple-500",
  },
];

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="relative py-24 lg:py-32 bg-slate-50 dark:bg-slate-900"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16 lg:mb-20">
            <span className="text-sm font-semibold text-blue-500 uppercase tracking-widest">
              What We Do
            </span>
            <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white">
              Services We Deliver
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              From strategy to execution, we provide end-to-end digital services
              that transform businesses.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} delay={i * 0.1}>
              <motion.div
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative p-8 rounded-2xl glass border border-slate-200 dark:border-slate-700 hover:border-transparent transition-all duration-500 cursor-default"
                style={{
                  transformStyle: "preserve-3d",
                }}
                animate={{
                  rotateX: hoveredIndex === i ? -3 : 0,
                  rotateY: hoveredIndex === i ? 3 : 0,
                  scale: hoveredIndex === i ? 1.02 : 1,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 to-cyan-500/5 dark:from-blue-500/10 dark:to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div
                  className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all duration-500`}
                >
                  <service.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="relative text-xl font-semibold text-slate-900 dark:text-white mb-3">
                  {service.title}
                </h3>
                <p className="relative text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="relative flex items-center gap-2 text-sm font-medium text-blue-500 group-hover:gap-3 transition-all duration-300">
                  Learn More
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
