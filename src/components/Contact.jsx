import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import emailjs from "@emailjs/browser";
import { personalInfo } from "../data";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiCheck,
  FiAlertCircle,
} from "react-icons/fi";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.message.trim()) e.message = "Message is required";
    else if (form.message.trim().length < 10)
      e.message = "Message is too short";
    return e;
  };

  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setStatus("loading");
    try {
      await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        formRef.current,
        PUBLIC_KEY,
      );
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.6, delay },
  });

  const inputClass = (field) =>
    `w-full border rounded-lg px-4 py-3 font-body text-sm
   text-white placeholder-slate-500 outline-none transition-all duration-200
   focus:border-teal-400/50
   ${errors[field] ? "border-red-400/50" : "border-white/10"}`;

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative z-10" ref={sectionRef}>
        {/* Heading */}
        <motion.div {...fadeUp(0)} className="mb-16">
          <p className="font-mono text-teal-400 text-sm tracking-widest mb-3">
            05. Contact
          </p>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white section-line">
            Let's Work Together
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* ── Left: Info ── */}
          <motion.div {...fadeUp(0.1)}>
            <p className="font-body text-slate-400 text-lg leading-relaxed mb-10">
              I'm currently open to full-time opportunities. Whether you have a
              role in mind, a project to collaborate on, or just want to say
              hello — my inbox is always open.
            </p>

            <div className="flex flex-col gap-4 mb-10">
              {[
                {
                  icon: <FiMail />,
                  label: "Email",
                  value: personalInfo.email,
                  href: `mailto:${personalInfo.email}`,
                },
                {
                  icon: <FiPhone />,
                  label: "Phone",
                  value: personalInfo.phone,
                  href: `tel:${personalInfo.phone}`,
                },
                {
                  icon: <FiMapPin />,
                  label: "Location",
                  value: personalInfo.location,
                  href: null,
                },
              ].map(({ icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-teal-400/10 flex items-center justify-center text-teal-400 flex-shrink-0">
                    {icon}
                  </div>
                  <div>
                    <p className="font-mono text-xs text-slate-500 mb-0.5">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="font-body text-sm text-slate-300 hover:text-teal-400 transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="font-body text-sm text-slate-300">
                        {value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              {[
                {
                  icon: <FiGithub size={18} />,
                  href: personalInfo.github,
                  label: "GitHub",
                },
                {
                  icon: <FiLinkedin size={18} />,
                  href: personalInfo.linkedin,
                  label: "LinkedIn",
                },
              ].map(({ icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    scale: 1.1,
                    borderColor: "rgba(0,201,167,0.4)",
                  }}
                  className="w-10 h-10 rounded-lg glass border border-white/5 flex items-center justify-center text-slate-400 hover:text-teal-400 transition-colors"
                  aria-label={label}
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* ── Right: Form ── */}
          <motion.div {...fadeUp(0.2)}>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="glass rounded-xl border border-white/5 p-8 flex flex-col gap-5"
              noValidate
            >
              {/* Name */}
              <div>
                <label className="block font-mono text-xs text-slate-400 mb-2 tracking-wider">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  name="from_name"
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  placeholder="John Doe"
                  className={inputClass("name")}
                  style={{ background: "rgba(255,255,255,0.04)" }}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <FiAlertCircle size={12} /> {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block font-mono text-xs text-slate-400 mb-2 tracking-wider">
                  YOUR EMAIL
                </label>
                <input
                  type="email"
                  name="from_email"
                  value={form.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="hello@example.com"
                  className={inputClass("email")}
                  style={{ background: "rgba(255,255,255,0.04)" }}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <FiAlertCircle size={12} /> {errors.email}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label className="block font-mono text-xs text-slate-400 mb-2 tracking-wider">
                  MESSAGE
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="I'd like to talk about..."
                  rows={5}
                  className={`${inputClass("message")} resize-none`}
                  style={{ background: "rgba(255,255,255,0.04)" }}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <FiAlertCircle size={12} /> {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={status === "loading" || status === "success"}
                whileHover={
                  status === "idle"
                    ? {
                        scale: 1.02,
                        boxShadow: "0 0 30px rgba(0,201,167,0.25)",
                      }
                    : {}
                }
                whileTap={status === "idle" ? { scale: 0.98 } : {}}
                className={`w-full py-3.5 rounded-lg font-display font-semibold text-sm 
                  flex items-center justify-center gap-2 transition-all duration-300 ${
                    status === "success"
                      ? "bg-green-500/20 border border-green-500/30 text-green-400 cursor-default"
                      : status === "error"
                        ? "bg-red-500/20 border border-red-500/30 text-red-400 cursor-default"
                        : status === "loading"
                          ? "bg-teal-400/20 border border-teal-400/20 text-teal-400 cursor-not-allowed"
                          : "bg-teal-400 cursor-pointer hover:bg-teal-500"
                  }`}
                style={status === "idle" ? { color: "#060d1f" } : {}}
              >
                {status === "loading" && (
                  <svg
                    className="animate-spin w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    />
                  </svg>
                )}
                {status === "success" && <FiCheck size={16} />}
                {status === "error" && <FiAlertCircle size={16} />}
                {status === "idle" && <FiSend size={16} />}

                {status === "loading"
                  ? "Sending..."
                  : status === "success"
                    ? "Message Sent!"
                    : status === "error"
                      ? "Failed — Try Again"
                      : "Send Message"}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
