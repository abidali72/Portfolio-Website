"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { FiChevronLeft, FiChevronRight, FiStar } from "react-icons/fi";

const testimonials = [
  {
    quote:
      "Shazaib completely transformed our digital presence. His strategic approach and stunning design work exceeded our expectations. Our conversion rates have increased by 200% since the launch.",
    name: "Sarah Chen",
    title: "CEO, Quantum Finance",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
    rating: 5,
  },
  {
    quote:
      "Working with Shazaib was an absolute pleasure. He understood our vision perfectly and delivered a product that truly sets us apart in the market. Highly recommended.",
    name: "James Mitchell",
    title: "Founder, Luxe Retail",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
    rating: 5,
  },
  {
    quote:
      "The level of creativity and technical expertise Shazaib brings is unmatched. He doesn't just build websites — he creates digital experiences that captivate and convert.",
    name: "Emily Rodriguez",
    title: "CMO, GrowthEngine",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
    rating: 5,
  },
  {
    quote:
      "From branding to development, Shazaib delivered excellence at every step. His attention to detail and commitment to quality made all the difference.",
    name: "David Park",
    title: "Director, HealthConnect",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80",
    rating: 5,
  },
];

const logos = [
  "Google", "Microsoft", "Amazon", "Meta", "Netflix", "Spotify", "Slack", "Airbnb",
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section
      id="testimonials"
      className="relative py-24 lg:py-32 bg-slate-50 dark:bg-slate-900 overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-radial from-blue-500/5 to-transparent rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <span className="text-sm font-semibold text-blue-500 uppercase tracking-widest">
              Testimonials
            </span>
            <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white">
              What Our Clients Say
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Trusted by industry leaders worldwide to deliver exceptional
              digital experiences.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="relative max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="relative p-8 lg:p-12 rounded-2xl glass border border-slate-200 dark:border-slate-700"
              >
                <div className="absolute -top-4 left-8 text-6xl text-blue-500/20 dark:text-blue-500/30 font-serif leading-none">
                  &ldquo;
                </div>

                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonials[current].rating }).map(
                    (_, i) => (
                      <FiStar
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    )
                  )}
                </div>

                <p className="text-lg lg:text-xl text-slate-700 dark:text-slate-300 leading-relaxed mb-8 relative z-10">
                  {testimonials[current].quote}
                </p>

                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[current].avatar}
                    alt={testimonials[current].name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-500/20"
                  />
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">
                      {testimonials[current].name}
                    </div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                      {testimonials[current].title}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-12 h-12 rounded-full glass flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-blue-500 transition-colors"
              >
                <FiChevronLeft size={20} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === current
                        ? "bg-blue-500 w-6"
                        : "bg-slate-300 dark:bg-slate-600"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-12 h-12 rounded-full glass flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-blue-500 transition-colors"
              >
                <FiChevronRight size={20} />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mt-20">
            <p className="text-center text-sm text-slate-500 dark:text-slate-500 font-medium uppercase tracking-wider mb-8">
              Trusted by leading companies worldwide
            </p>
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
              {logos.map((logo) => (
                <span
                  key={logo}
                  className="text-lg font-bold text-slate-300 dark:text-slate-600 opacity-50 hover:opacity-100 transition-opacity"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
