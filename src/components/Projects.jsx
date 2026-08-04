import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { projects } from "../data";
import { FiGithub, FiExternalLink } from "react-icons/fi";

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [showAll, setShowAll] = useState(false);

  const displayed = showAll ? projects : projects.slice(0, 4);

  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative z-10" ref={ref}>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-mono text-teal-400 text-sm tracking-widest mb-3">
            03. Projects
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white section-line">
            What I've Built
          </h2>
        </motion.div>

        {/* Featured project (CodeFlow) - large card */}
        {projects[0] && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-8"
          >
            <ProjectCard project={projects[0]} featured />
          </motion.div>
        )}

        {/* Other projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayed.slice(1).map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>

        {/* Show more */}
        {!showAll && projects.length > 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="mt-10 text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAll(true)}
              className="px-7 py-3 border border-teal-400/40 text-teal-400 font-display font-medium rounded hover:bg-teal-400/10 transition-all duration-200"
            >
              Show More Projects
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project, featured }) {
  return (
    <motion.div
      whileHover={{ y: -6, borderColor: "rgba(0,201,167,0.25)" }}
      className={
        "glass rounded-xl border border-white/5 overflow-hidden transition-all duration-300 h-full flex flex-col"
      }
    >
      {/* Color accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-teal-400 to-cyan-400 flex-shrink-0" />

      <div className={`p-6 flex flex-col flex-1 ${featured ? "md:p-8" : ""}`}>
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3
                className={`font-display font-bold text-white ${featured ? "text-2xl" : "text-lg"}`}
              >
                {project.title}
              </h3>
              {project.status === "In Progress" && (
                <span className="px-2 py-0.5 text-xs font-mono text-teal-400 border border-teal-400/30 rounded-full bg-teal-400/5">
                  Active Development
                </span>
              )}
            </div>
            <p className="text-sm text-slate-400 font-body">
              {project.subtitle}
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0 items-center mt-1">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-teal-400 transition-colors"
            >
              <FiGithub size={18} />
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1 rounded-md border border-slate-600 text-slate-300 hover:border-teal-400 hover:text-teal-400 transition-all duration-300 text-sm"
              >
                Live
                <FiExternalLink size={15} />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="font-body text-slate-400 text-sm leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Highlights (featured only) */}
        {featured && project.highlights && (
          <ul
            className={`mb-5 ${featured ? "md:grid md:grid-cols-2 md:gap-x-6" : "space-y-1.5"}`}
          >
            {project.highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-2 text-sm text-slate-400 mb-1.5"
              >
                <span className="text-teal-400 mt-0.5 flex-shrink-0">▸</span>
                {h}
              </li>
            ))}
          </ul>
        )}

        {/* Stack chips */}
        <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-white/5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="text-xs font-mono text-slate-500 px-2 py-1 bg-white/3 rounded"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
