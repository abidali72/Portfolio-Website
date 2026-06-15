"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import {
  FiSend,
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiCheck,
} from "react-icons/fi";
import { FaLinkedin } from "react-icons/fa6";
import {
  SiX,
  SiGithub,
  SiDribbble,
} from "react-icons/si";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactInfo = [
    {
      icon: FiMapPin,
      label: "Our Location",
      value: "123 Innovation Drive, San Francisco, CA 94105",
    },
    {
      icon: FiMail,
      label: "Email Us",
      value: "hello@shazaibali.dev",
    },
    {
      icon: FiPhone,
      label: "Call Us",
      value: "+1 (555) 123-4567",
    },
    {
      icon: FiClock,
      label: "Working Hours",
      value: "Mon - Fri: 9:00 AM - 6:00 PM",
    },
  ];

  const socialLinks = [
    { icon: SiX, href: "#", label: "X" },
    { icon: FaLinkedin, href: "#", label: "LinkedIn" },
    { icon: SiGithub, href: "#", label: "GitHub" },
    { icon: SiDribbble, href: "#", label: "Dribbble" },
  ];

  return (
    <section
      id="contact"
      className="relative py-24 lg:py-32 bg-slate-50 dark:bg-slate-900"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16 lg:mb-20">
            <span className="text-sm font-semibold text-blue-500 uppercase tracking-widest">
              Get In Touch
            </span>
            <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white">
              Let&apos;s Work Together
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Ready to start your next project? We&apos;d love to hear from you.
              Drop us a message and we&apos;ll get back to you within 24 hours.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
          <div className="lg:col-span-3">
            <ScrollReveal direction="left">
              <form
                onSubmit={handleSubmit}
                className="p-8 lg:p-10 rounded-2xl glass border border-slate-200 dark:border-slate-700"
              >
                <div className="grid sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="mb-5">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300"
                    placeholder="Your Company Ltd."
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-300 resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  className={`w-full flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-full transition-all duration-300 ${
                    submitted
                      ? "bg-green-500 text-white"
                      : "bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-xl hover:shadow-blue-500/25"
                  }`}
                >
                  {submitted ? (
                    <>
                      <FiCheck size={18} />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <FiSend size={18} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-2 space-y-6">
            {contactInfo.map((info, i) => (
              <ScrollReveal
                key={info.label}
                delay={i * 0.1}
                direction="right"
              >
                <div className="flex items-start gap-4 p-5 rounded-xl glass border border-slate-200 dark:border-slate-700 hover:border-blue-500/30 transition-all duration-300">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20 flex items-center justify-center shrink-0">
                    <info.icon className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 dark:text-slate-400 mb-0.5">
                      {info.label}
                    </div>
                    <div className="text-sm font-medium text-slate-900 dark:text-white">
                      {info.value}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}

            <ScrollReveal direction="right">
              <div className="p-5 rounded-xl glass border border-slate-200 dark:border-slate-700">
                <div className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">
                  Follow Us
                </div>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-blue-500 hover:text-white transition-all duration-300"
                      aria-label={social.label}
                    >
                      <social.icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="h-48 rounded-xl overflow-hidden glass border border-slate-200 dark:border-slate-700">
                <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center">
                  <div className="text-center">
                    <FiMapPin className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      San Francisco, CA
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
