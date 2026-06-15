"use client";

import ScrollReveal from "./ScrollReveal";
import AnimatedCounter from "./AnimatedCounter";
import { FiTarget, FiEye, FiAward } from "react-icons/fi";

const stats = [
  { value: 150, suffix: "+", label: "Projects Delivered" },
  { value: 50, suffix: "+", label: "Happy Clients" },
  { value: 8, suffix: "+", label: "Years Experience" },
  { value: 15, suffix: "+", label: "Team Members" },
];

const values = [
  {
    icon: FiTarget,
    title: "Our Mission",
    description:
      "To create digital solutions that make a lasting impact, helping businesses thrive in an ever-evolving digital landscape.",
  },
  {
    icon: FiEye,
    title: "Our Vision",
    description:
      "To be the leading force in digital innovation, setting new standards for excellence in web experiences worldwide.",
  },
  {
    icon: FiAward,
    title: "Our Approach",
    description:
      "We combine strategic thinking with creative execution, ensuring every project delivers real business value.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 lg:py-32 bg-white dark:bg-navy"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16 lg:mb-20">
            <span className="text-sm font-semibold text-blue-500 uppercase tracking-widest">
              About Us
            </span>
            <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white">
              Crafting Digital Excellence
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              We are a team of passionate designers, developers, and strategists
              dedicated to building exceptional digital experiences.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {values.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.15}>
              <div className="group p-8 rounded-2xl glass hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <item.icon className="w-6 h-6 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="relative p-8 rounded-2xl text-center bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-blue-500/30 dark:hover:border-blue-500/30 transition-all duration-300">
                <div className="text-4xl lg:text-5xl font-bold text-gradient mb-2">
                  <AnimatedCounter
                    end={stat.value}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                  {stat.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
