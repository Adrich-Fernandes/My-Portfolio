import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Loader2, CheckCircle2, AlertCircle, ArrowUpRight } from "lucide-react";
import { Github, Linkedin, Instagram } from "./SocialIcons";

export default function ContactSection({
  darkMode,
  themeColors,
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  staggerContainer,
  formData,
  handleChange,
  handleSubmit,
  status,
}) {
  const glassStyle = {
    backgroundColor: darkMode ? "rgba(19, 27, 23, 0.56)" : "rgba(255, 255, 255, 0.68)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    borderColor: themeColors.border,
  };
  const contactDetails = [
    {
      icon: <Mail className="w-4 h-4" />,
      label: "Email",
      value: "adrichancyfernandes@gmail.com",
      href: "mailto:adrichancyfernandes@gmail.com",
    },
    {
      icon: <Phone className="w-4 h-4" />,
      label: "Phone",
      value: "+91 7899642377",
      href: "tel:+917899642377",
    },
    {
      icon: <MapPin className="w-4 h-4" />,
      label: "Location",
      value: "Kumta, Karnataka – 581343",
      href: null,
    },
  ];

  const socials = [
    { href: "https://github.com/Adrich-Fernandes", label: "GitHub", icon: <Github className="w-4 h-4" /> },
    { href: "https://www.linkedin.com/in/adrich-fernandes-b14b2034b/", label: "LinkedIn", icon: <Linkedin className="w-4 h-4" /> },
    { href: "https://www.instagram.com/adrich__fernandes/?__pwa=1", label: "Instagram", icon: <Instagram className="w-4 h-4" /> },
    { href: "mailto:adrichancyfernandes@gmail.com", label: "Email", icon: <Mail className="w-4 h-4" /> },
  ];

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 border-t"
      style={{ borderColor: themeColors.border }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          {/* Section Header */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 pb-8 border-b"
            style={{ borderColor: themeColors.border }}
          >
            <div>
              <span
                className="font-mono-code text-xs uppercase tracking-widest block mb-3"
                style={{ color: themeColors.textMuted }}
              >
                05 / Contact
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                Let’s build something reliable.
              </h2>
            </div>
            <p
              className="text-sm sm:text-base max-w-md leading-relaxed"
              style={{ color: themeColors.textSecondary }}
            >
              Open to backend engineering roles, full-stack collaborations, and AI-integrated product builds.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left — Direct Channels */}
            <motion.div variants={fadeInLeft} className="lg:col-span-5 space-y-4">
              {contactDetails.map((item) => {
                const content = (
                  <div
                    className="flex items-center justify-between p-4 rounded-2xl border transition-colors duration-200"
                    style={glassStyle}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className="w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0"
                        style={{
                          borderColor: themeColors.border,
                          backgroundColor: themeColors.surfaceSubtle,
                          color: themeColors.textPrimary,
                        }}
                      >
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <p
                          className="font-mono-code text-[11px] uppercase tracking-wider"
                          style={{ color: themeColors.textMuted }}
                        >
                          {item.label}
                        </p>
                        <p className="text-sm font-medium truncate">
                          {item.value}
                        </p>
                      </div>
                    </div>
                    {item.href && (
                      <ArrowUpRight
                        className="w-4 h-4 flex-shrink-0 ml-2"
                        style={{ color: themeColors.textMuted }}
                      />
                    )}
                  </div>
                );

                return item.href ? (
                  <a key={item.label} href={item.href} className="block hover:opacity-90 transition-opacity">
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}

              {/* Social Links */}
              <div className="pt-4">
                <p
                  className="font-mono-code text-[11px] uppercase tracking-wider mb-3"
                  style={{ color: themeColors.textMuted }}
                >
                  Connect Online
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {socials.map((s) => (
                    <motion.a
                      key={s.label}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      href={s.href}
                      target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full border text-xs font-medium inline-flex items-center gap-2 transition-colors duration-200"
                      style={{
                        borderColor: themeColors.border,
                        backgroundColor: themeColors.surface,
                        color: themeColors.textPrimary,
                      }}
                    >
                      {s.icon}
                      <span>{s.label}</span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right — Contact Form */}
            <motion.form
              variants={fadeInRight}
              onSubmit={handleSubmit}
              className="lg:col-span-7 space-y-5 p-6 sm:p-8 rounded-[24px] border"
              style={glassStyle}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    className="block font-mono-code text-xs uppercase tracking-wider mb-2"
                    style={{ color: themeColors.textSecondary }}
                  >
                    Name
                  </label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-colors duration-200"
                    style={{
                      backgroundColor: themeColors.surfaceSubtle,
                      borderColor: themeColors.border,
                      color: themeColors.textPrimary,
                    }}
                    onFocus={(e) => (e.target.style.borderColor = themeColors.borderStrong)}
                    onBlur={(e) => (e.target.style.borderColor = themeColors.border)}
                  />
                </div>

                <div>
                  <label
                    className="block font-mono-code text-xs uppercase tracking-wider mb-2"
                    style={{ color: themeColors.textSecondary }}
                  >
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-colors duration-200"
                    style={{
                      backgroundColor: themeColors.surfaceSubtle,
                      borderColor: themeColors.border,
                      color: themeColors.textPrimary,
                    }}
                    onFocus={(e) => (e.target.style.borderColor = themeColors.borderStrong)}
                    onBlur={(e) => (e.target.style.borderColor = themeColors.border)}
                  />
                </div>
              </div>

              <div>
                <label
                  className="block font-mono-code text-xs uppercase tracking-wider mb-2"
                  style={{ color: themeColors.textSecondary }}
                >
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, project, or collaboration..."
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none border transition-colors duration-200 resize-none"
                  style={{
                    backgroundColor: themeColors.surfaceSubtle,
                    borderColor: themeColors.border,
                    color: themeColors.textPrimary,
                  }}
                  onFocus={(e) => (e.target.style.borderColor = themeColors.borderStrong)}
                  onBlur={(e) => (e.target.style.borderColor = themeColors.border)}
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === "submitting"}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="group w-full py-3.5 rounded-full text-sm font-medium flex items-center justify-center gap-2.5 transition-opacity hover:opacity-95"
                style={{
                  backgroundColor: themeColors.forestHover,
                  color: "#f4f3ee",
                  opacity: status === "submitting" ? 0.7 : 1,
                }}
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5"
                      style={{ backgroundColor: themeColors.lime, color: themeColors.limeInk }}
                    >
                      <Send className="w-3 h-3" />
                    </span>
                  </>
                )}
              </motion.button>

              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-emerald-500 text-sm"
                >
                  <CheckCircle2 className="w-4 h-4" /> Message sent successfully.
                </motion.div>
              )}
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-red-500 text-sm"
                >
                  <AlertCircle className="w-4 h-4" /> Something went wrong. Please try again.
                </motion.div>
              )}
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
