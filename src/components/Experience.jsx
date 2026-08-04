import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience, education } from "../data";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-mono text-teal-400 text-sm tracking-widest mb-3">
            04. Experience
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white section-line">
            My Journey
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Work Experience */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display font-semibold text-lg text-slate-300 mb-6 flex items-center gap-3"
            >
              <span className="w-6 h-px bg-teal-400" />
              Work Experience
            </motion.h3>
            <div className="relative pl-6 border-l border-white/10">
              {experience.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="relative mb-8 last:mb-0"
                >
                  {/* Dot */}
                  <div className="absolute -left-9 top-1 w-3 h-3 rounded-full bg-teal-400 ring-4 ring-navy-900" />

                  <motion.div
                    whileHover={{ borderColor: "rgba(0,201,167,0.2)" }}
                    className="glass rounded-xl p-5 border border-white/5 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                      <div>
                        <h4 className="font-display font-semibold text-white">
                          {exp.title}
                        </h4>
                        <p className="text-sm text-teal-400 font-mono">
                          {exp.type}
                        </p>
                      </div>
                      <span className="text-xs font-mono text-slate-500 bg-white/5 px-2 py-1 rounded">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 italic mb-3">
                      {exp.company} · {exp.location}
                    </p>
                    <ul className="space-y-1.5">
                      {exp.points.map((p, pi) => (
                        <li
                          key={pi}
                          className="flex items-start gap-2 text-sm text-slate-400"
                        >
                          <span className="text-teal-400 mt-0.5 flex-shrink-0">
                            ▸
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              ))}

              {/* Self-learning entry */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="relative mb-8"
              >
                <div className="absolute -left-9 top-1 w-3 h-3 rounded-full bg-teal-400/40 ring-4 ring-navy-900 border border-teal-400/40" />
                <motion.div
                  whileHover={{ borderColor: "rgba(0,201,167,0.2)" }}
                  className="glass rounded-xl p-5 border border-teal-400/15 transition-all duration-300"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                    <h4 className="font-display font-semibold text-white">
                      Independent Development
                    </h4>
                  </div>
                  <p className="text-xs font-mono text-teal-400 mb-2">
                    Oct 2024 – Present
                  </p>
                  <ul className="space-y-1.5">
                    {[
                      "Building CodeFlow — SaaS collaborative coding platform",
                      "Freelance web development projects",
                      "System design and architecture patterns",
                    ].map((p) => (
                      <li
                        key={p}
                        className="flex items-start gap-2 text-sm text-slate-400"
                      >
                        <span className="text-teal-400 mt-0.5 flex-shrink-0">
                          ▸
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Education */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display font-semibold text-lg text-slate-300 mb-6 flex items-center gap-3"
            >
              <span className="w-6 h-px bg-teal-400" />
              Education
            </motion.h3>
            <div className="relative pl-6 border-l border-white/10">
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                  className="relative mb-8 last:mb-0"
                >
                  <div className="absolute -left-9 top-1 w-3 h-3 rounded-full bg-cyan-400 ring-4 ring-navy-900" />
                  <motion.div
                    whileHover={{ borderColor: "rgba(46,134,193,0.2)" }}
                    className="glass rounded-xl p-5 border border-white/5 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                      <h4 className="font-display font-semibold text-white">
                        {edu.degree}
                      </h4>
                      <span className="text-xs font-mono text-slate-500 bg-white/5 px-2 py-1 rounded">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 italic">
                      {edu.institution}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {edu.location}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
