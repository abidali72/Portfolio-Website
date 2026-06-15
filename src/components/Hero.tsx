"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { FiArrowRight, FiPlay } from "react-icons/fi";

const FloatingShapes = dynamic(() => import("@/components/FloatingShapes"), {
  ssr: false,
  loading: () => null,
});

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-navy dark:via-navy-light dark:to-navy"
    >
      <FloatingShapes />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/60 dark:to-navy/60 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 lg:py-40">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-blue-600 dark:text-blue-400 mb-8">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              Award-Winning Digital Agency
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.1] tracking-tight text-slate-900 dark:text-white mb-6"
          >
            We Design{" "}
            <span className="text-gradient">Experiences</span>
            <br />
            That Drive Growth
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mb-10 leading-relaxed"
          >
            A full-stack developer and UI/UX designer crafting exceptional
            web experiences. I blend creativity with technology to build
            products that stand out and deliver measurable results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => scrollTo("#portfolio")}
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-full text-base hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300"
            >
              View Our Work
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo("#contact")}
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 glass text-slate-700 dark:text-slate-200 font-semibold rounded-full text-base hover:bg-white/90 dark:hover:bg-slate-800/90 transition-all duration-300"
            >
              <FiPlay className="w-4 h-4" />
              Watch Showreel
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-16 flex flex-wrap items-center gap-8"
          >
            <p className="text-sm text-slate-500 dark:text-slate-500 font-medium uppercase tracking-wider">
              Trusted by
            </p>
            {["Google", "Microsoft", "Amazon", "Meta"].map((brand) => (
              <span
                key={brand}
                className="text-lg font-bold text-slate-300 dark:text-slate-600 opacity-60 hover:opacity-100 transition-opacity"
              >
                {brand}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <motion.button
          onClick={() => scrollTo("#about")}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { delay: 1.5, duration: 0.5 },
            y: { delay: 1.5, duration: 2, repeat: Infinity },
          }}
          className="w-8 h-12 rounded-full glass flex items-center justify-center"
        >
          <div className="w-1 h-3 rounded-full bg-slate-400 dark:bg-slate-500" />
        </motion.button>
      </div>
    </section>
  );
}
