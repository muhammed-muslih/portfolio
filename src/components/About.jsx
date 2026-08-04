import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { personalInfo } from "../data";
import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 dot-grid opacity-50 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative z-10" ref={ref}>
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          {/* Section heading */}
          <motion.div variants={item} className="mb-16">
            <p className="font-mono text-teal-400 text-sm tracking-widest mb-3">
              01. About
            </p>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white section-line">
              Who I Am
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Left - Bio */}
            <motion.div variants={item}>
              <p className="font-body text-slate-300 text-lg leading-relaxed mb-6">
                {personalInfo.bio}
              </p>
              <p className="font-body text-slate-400 leading-relaxed mb-8">
                I enjoy turning ideas into scalable products by combining
                thoughtful backend architecture with modern frontend
                development. I'm passionate about writing clean, maintainable
                code and continuously improving my skills by building
                real-world, production-style applications.
              </p>

              {/* Contact chips */}
              <div className="flex flex-col gap-3">
                {[
                  { icon: <FiMapPin />, text: personalInfo.location },
                  {
                    icon: <FiMail />,
                    text: personalInfo.email,
                    href: `mailto:${personalInfo.email}`,
                  },
                  { icon: <FiPhone />, text: personalInfo.phone },
                ].map(({ icon, text, href }) => (
                  <div
                    key={text}
                    className="flex items-center gap-3 text-slate-400"
                  >
                    <span className="text-teal-400">{icon}</span>
                    {href ? (
                      <a
                        href={href}
                        className="hover:text-teal-400 transition-colors"
                      >
                        {text}
                      </a>
                    ) : (
                      <span>{text}</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right - Stats + Currently Building */}
            <motion.div variants={item} className="flex flex-col gap-6">
              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { number: "3+", label: "Years Learning" },
                  { number: "5+", label: "Projects Built" },
                  { number: "1", label: "Contract Role" },
                  { number: "∞", label: "Lines of Code" },
                ].map(({ number, label }) => (
                  <motion.div
                    key={label}
                    whileHover={{
                      scale: 1.03,
                      borderColor: "rgba(0,201,167,0.3)",
                    }}
                    className="glass rounded-xl p-5 border border-white/5 text-center transition-all duration-200"
                  >
                    <p className="font-display font-bold text-3xl gradient-text mb-1">
                      {number}
                    </p>
                    <p className="font-body text-xs text-slate-400">{label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Currently building */}
              <motion.div
                whileHover={{ borderColor: "rgba(0,201,167,0.3)" }}
                className="glass rounded-xl p-5 border border-teal-400/20"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                  <span className="font-mono text-xs text-teal-400 tracking-widest">
                    CURRENTLY BUILDING
                  </span>
                </div>
                <p className="font-display font-semibold text-white mb-1">
                  Gatherly
                </p>
                <p className="font-body text-sm text-slate-400">
                  A production-style venue booking and management platform
                  featuring secure authentication, role-based access control,
                  owner onboarding, and a draft-based moderation workflow for
                  administrator approval.
                </p>
                <div className="mt-3 flex gap-2 flex-wrap">
                  {[
                    "TypeScript",
                    "Node.js",
                    "Redis",
                    "MongoDB",
                    "JWT",
                    "Zod",
                  ].map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono text-teal-400/70 bg-teal-400/5 px-2 py-1 rounded border border-teal-400/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
