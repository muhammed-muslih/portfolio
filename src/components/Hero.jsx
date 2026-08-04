import { motion } from "framer-motion";
import { personalInfo } from "../data";
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from "react-icons/fi";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: "easeOut" },
});

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center dot-grid overflow-hidden"
    >
      {/* Background glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-400/5 rounded-full blur-3xl pointer-events-none" />

      {/* Animated grid lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-teal-400/10 to-transparent"
            style={{ left: `${(i + 1) * 18}%` }}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: i * 0.15, ease: "easeOut" }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-24 pb-16 relative z-10">
        <div className="max-w-3xl">
          {/* Status badge */}
          <motion.div {...fadeUp(0.1)} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-mono text-teal-400 border border-teal-400/20">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              Available for full-time opportunities
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.div {...fadeUp(0.2)} className="mb-2">
            <p className="font-mono text-teal-400 text-sm tracking-widest mb-3">
              HELLO, I'm
            </p>
            <h1 className="font-display font-bold text-5xl md:text-7xl text-white leading-tight">
              Muhammed
              <br />
              <span className="gradient-text">Muslih</span>
            </h1>
          </motion.div>

          {/* Role */}
          <motion.div {...fadeUp(0.35)} className="mb-6">
            <div className="flex items-center gap-3 mt-4">
              <div className="w-8 h-px bg-teal-400" />
              <p className="font-display font-medium text-xl md:text-2xl text-slate-300">
                Full Stack Software Developer
              </p>
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.p
            {...fadeUp(0.45)}
            className="font-body text-slate-400 text-lg leading-relaxed max-w-xl mb-10"
          >
            I build scalable full-stack applications with secure backend
            architectures, modern frontend experiences, and production-ready
            REST APIs.
          </motion.p>

          {/* Tech stack chips */}
          <motion.div {...fadeUp(0.55)} className="flex flex-wrap gap-2 mb-10">
            {[
              "React",
              "TypeScript",
              "Node.js",
              "Express.js",
              "MongoDB",
              "Redis",
            ].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-xs font-mono text-slate-400 glass rounded border border-white/5 hover:border-teal-400/30 hover:text-teal-400 transition-all duration-200"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            {...fadeUp(0.65)}
            className="flex flex-wrap gap-4 items-center mb-12"
          >
            <motion.a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 30px rgba(0,201,167,0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              className="px-7 py-3 bg-teal-400 text-navy-900 font-display font-semibold rounded hover:bg-teal-500 transition-colors"
              style={{ color: "#060d1f" }}
            >
              View Projects
            </motion.a>
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-7 py-3 border border-white/20 text-white font-display font-medium rounded hover:border-teal-400/50 transition-colors"
            >
              Get In Touch
            </motion.a>
          </motion.div>

          {/* Social links */}
          <motion.div {...fadeUp(0.75)} className="flex gap-5">
            {[
              {
                icon: <FiGithub />,
                href: personalInfo.github,
                label: "GitHub",
              },
              {
                icon: <FiLinkedin />,
                href: personalInfo.linkedin,
                label: "LinkedIn",
              },
              {
                icon: <FiMail />,
                href: `mailto:${personalInfo.email}`,
                label: "Email",
              },
            ].map(({ icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, color: "#00c9a7" }}
                className="text-slate-400 hover:text-teal-400 transition-colors text-xl"
                aria-label={label}
              >
                {icon}
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Floating code card */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease: "easeOut" }}
          className="hidden absolute right-0 top-1/2 -translate-y-1/2 w-80 "
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="glass rounded-xl p-5 border border-white/5 teal-glow"
          >
            <div className="flex gap-1.5 mb-4">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-teal-400/70" />
            </div>
            <pre className="font-mono text-xs leading-relaxed">
              <span className="text-slate-500">// muslih.config.js</span>
              {"\n"}
              <span className="text-cyan-400">const</span>
              <span className="text-white"> dev </span>
              <span className="text-slate-400">= {"{"}</span>
              {"\n"}
              <span className="text-slate-400"> </span>
              <span className="text-teal-400">stack</span>
              <span className="text-slate-400">: </span>
              <span className="text-yellow-300/80">"MERN"</span>
              <span className="text-slate-400">,</span>
              {"\n"}
              <span className="text-slate-400"> </span>
              <span className="text-teal-400">type</span>
              <span className="text-slate-400">: </span>
              <span className="text-yellow-300/80">"TypeScript"</span>
              <span className="text-slate-400">,</span>
              {"\n"}
              <span className="text-slate-400"> </span>
              <span className="text-teal-400">open</span>
              <span className="text-slate-400">: </span>
              <span className="text-cyan-400">true</span>
              <span className="text-slate-400">,</span>
              {"\n"}
              <span className="text-slate-400"> </span>
              <span className="text-teal-400">learning</span>
              <span className="text-slate-400">: </span>
              <span className="text-cyan-400">always</span>
              {"\n"}
              <span className="text-slate-400">{"}"}</span>
            </pre>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs font-mono text-slate-500 tracking-widest">
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-teal-400"
        >
          <FiArrowDown />
        </motion.div>
      </motion.div>
    </section>
  );
}
