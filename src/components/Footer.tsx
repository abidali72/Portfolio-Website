"use client";

import {
  FiArrowUp,
  FiHeart,
} from "react-icons/fi";
import { FaLinkedin } from "react-icons/fa6";
import {
  SiX,
  SiGithub,
  SiDribbble,
} from "react-icons/si";

const footerLinks = [
  {
    title: "Services",
    links: [
      "Web Development",
      "UI/UX Design",
      "Brand Strategy",
      "Mobile Apps",
      "SEO Optimization",
    ],
  },
  {
    title: "Company",
    links: [
      "About Us",
      "Our Work",
      "Careers",
      "Blog",
      "Contact",
    ],
  },
  {
    title: "Support",
    links: [
      "Help Center",
      "Privacy Policy",
      "Terms of Service",
      "Cookie Policy",
      "FAQ",
    ],
  },
];

const socialLinks = [
  { icon: SiX, href: "#", label: "X" },
  { icon: FaLinkedin, href: "#", label: "LinkedIn" },
  { icon: SiGithub, href: "#", label: "GitHub" },
  { icon: SiDribbble, href: "#", label: "Dribbble" },
];

export default function Footer() {
  const scrollToTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative bg-slate-900 dark:bg-black text-white">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 mb-16">
          <div className="lg:col-span-2">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 mb-6"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">N</span>
              </div>
              <span className="text-lg font-semibold text-white">
                Shazaib<span className="text-blue-400"> Ali</span>
              </span>
            </button>
            <p className="text-slate-400 max-w-md leading-relaxed mb-6">
              Full-stack developer and UI/UX designer crafting exceptional web
              experiences that captivate users and drive measurable results.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-500 hover:text-white transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-white mb-5 uppercase tracking-wider">
                {group.title}
              </h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link}>
                    <button className="text-sm text-slate-400 hover:text-blue-400 transition-colors">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Shazaib Ali. All rights reserved.
          </p>
          <p className="text-sm text-slate-500 flex items-center gap-1">
            Made with <FiHeart className="text-red-500" size={14} /> by Shazaib Ali
          </p>
        </div>
      </div>

      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full glass flex items-center justify-center text-blue-500 hover:text-white hover:bg-blue-500 transition-all duration-300 shadow-lg"
        aria-label="Scroll to top"
      >
        <FiArrowUp size={18} />
      </button>
    </footer>
  );
}
