import { useState } from "react";
import { motion } from "framer-motion";
import { profileData } from "../data/portfolioData";

function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [statusMessage, setStatusMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formState.name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
    setStatusMessage("Opening your email app with your message pre-filled.");
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 md:pl-24 md:pr-12 border-t border-[#1b1d21]/10 bg-[#c4c6c9]/55"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-mono-code uppercase tracking-[0.25em] text-[#525862] mb-3">
            05 / Contact
          </p>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#1b1d21] mb-12">
            <span className="bg-[#f4f4f3] px-3 py-0.5 inline-block">
              Let&apos;s Work Together
            </span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info Panel */}
            <div className="lg:col-span-5 space-y-6">
              <p className="text-base sm:text-lg text-[#343a44] leading-7">
                Have an internship, full-stack project, or collaboration in mind?
                Reach out directly by email or send a message using the form.
              </p>

              <div className="p-5 rounded-2xl bg-[#f4f4f3] border border-[#1b1d21]/10 space-y-3 shadow-[0_6px_20px_rgba(27,29,33,0.05)]">
                <p className="text-[11px] font-mono-code uppercase tracking-[0.2em] text-[#525862]">
                  Direct Email
                </p>
                <p className="font-mono-code text-sm text-[#1b1d21] break-all">
                  {profileData.email}
                </p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="px-4 py-2 rounded-full bg-[#2f3644] text-[#f4f4f3] text-xs font-semibold hover:bg-[#222834] transition cursor-pointer"
                  >
                    {copied ? "Copied!" : "Copy Email"}
                  </button>
                  <a
                    href={`mailto:${profileData.email}`}
                    className="px-4 py-2 rounded-full border border-[#2f3644]/40 text-[#1b1d21] text-xs font-semibold hover:bg-[#2f3644] hover:text-[#f4f4f3] transition"
                  >
                    Open Mail App
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-[#f4f4f3] border border-[#1b1d21]/10 text-xs font-mono-code text-[#1b1d21] hover:bg-[#2f3644] hover:text-[#f4f4f3] transition"
                >
                  GitHub ↗
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-[#f4f4f3] border border-[#1b1d21]/10 text-xs font-mono-code text-[#1b1d21] hover:bg-[#2f3644] hover:text-[#f4f4f3] transition"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

            {/* Right Message Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 rounded-3xl bg-[#f4f4f3] border border-[#1b1d21]/10 p-6 sm:p-8 shadow-[0_10px_28px_rgba(27,29,33,0.06)] space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono-code uppercase tracking-wider text-[#525862] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Alex Sharma"
                    className="w-full px-4 py-3 rounded-xl bg-[#e7e8ea]/80 border border-[#1b1d21]/10 text-sm text-[#1b1d21] placeholder:text-[#7a808a] focus:outline-none focus:border-[#2f3644]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono-code uppercase tracking-wider text-[#525862] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="alex@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#e7e8ea]/80 border border-[#1b1d21]/10 text-sm text-[#1b1d21] placeholder:text-[#7a808a] focus:outline-none focus:border-[#2f3644]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono-code uppercase tracking-wider text-[#525862] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Tell me about the role, project, or idea..."
                  className="w-full px-4 py-3 rounded-xl bg-[#e7e8ea]/80 border border-[#1b1d21]/10 text-sm text-[#1b1d21] placeholder:text-[#7a808a] focus:outline-none focus:border-[#2f3644] resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  className="px-7 py-3 rounded-full bg-[#2f3644] text-[#f4f4f3] text-sm font-semibold hover:bg-[#222834] transition cursor-pointer shadow-sm"
                >
                  Send Message
                </button>
                {statusMessage && (
                  <p className="text-xs font-medium text-[#2f3644]">
                    {statusMessage}
                  </p>
                )}
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
