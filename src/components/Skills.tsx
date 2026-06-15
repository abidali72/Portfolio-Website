"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { FaAws } from "react-icons/fa6";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiFigma,
  SiTailwindcss,
  SiVuedotjs,
  SiGraphql,
  SiDocker,
} from "react-icons/si";

const skills = [
  { name: "React / React Native", level: 95, icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", level: 92, icon: SiNextdotjs, color: "#000000" },
  { name: "TypeScript", level: 90, icon: SiTypescript, color: "#3178C6" },
  { name: "Node.js", level: 88, icon: SiNodedotjs, color: "#339933" },
  { name: "UI/UX Design", level: 85, icon: SiFigma, color: "#F24E1E" },
  { name: "Tailwind CSS", level: 93, icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Vue.js", level: 80, icon: SiVuedotjs, color: "#4FC08D" },
  { name: "GraphQL", level: 82, icon: SiGraphql, color: "#E10098" },
  { name: "Docker", level: 75, icon: SiDocker, color: "#2496ED" },
  { name: "AWS", level: 78, icon: FaAws, color: "#FF9900" },
];

const techStack: {
  icon: React.ComponentType<{ size?: number; color?: string }>;
  name: string;
  color: string;
}[] = [
  { icon: SiReact, name: "React", color: "#61DAFB" },
  { icon: SiNextdotjs, name: "Next.js", color: "#000000" },
  { icon: SiTypescript, name: "TypeScript", color: "#3178C6" },
  { icon: SiNodedotjs, name: "Node.js", color: "#339933" },
  { icon: SiFigma, name: "Figma", color: "#F24E1E" },
  { icon: SiTailwindcss, name: "Tailwind", color: "#06B6D4" },
  { icon: SiGraphql, name: "GraphQL", color: "#E10098" },
  { icon: SiDocker, name: "Docker", color: "#2496ED" },
];

function SkillBar({
  name,
  level,
  icon: Icon,
  color,
  index,
}: {
  name: string;
  level: number;
  icon: React.ComponentType<{ size?: number; color?: string }>;
  color: string;
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
            style={{ backgroundColor: `${color}15` }}
          >
            <Icon size={18} color={color} />
          </div>
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            {name}
          </span>
        </div>
        <span className="text-sm font-bold text-blue-500">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
          }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: index * 0.1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 lg:py-32 bg-white dark:bg-navy"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16 lg:mb-20">
            <span className="text-sm font-semibold text-blue-500 uppercase tracking-widest">
              Our Expertise
            </span>
            <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white">
              Skills & Technologies
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              We stay at the forefront of technology, mastering the tools and
              frameworks that power the modern web.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="space-y-6">
            {skills.map((skill, i) => (
              <ScrollReveal key={skill.name} delay={i * 0.05} direction="left">
                <SkillBar {...skill} index={i} />
              </ScrollReveal>
            ))}
          </div>

          <div>
            <ScrollReveal direction="right">
              <div className="p-8 rounded-2xl glass border border-slate-200 dark:border-slate-700">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-6">
                  Technology Stack
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {techStack.map((tech) => (
                    <div
                      key={tech.name}
                      className="group flex flex-col items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                        style={{ backgroundColor: `${tech.color}15` }}
                      >
                        <tech.icon size={24} color={tech.color} />
                      </div>
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-400 text-center">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
