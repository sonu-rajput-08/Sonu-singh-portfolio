import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";
import { profileData } from "../data/portfolioData";

function Hero({ onOpenCV }) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center px-6 md:pl-24 md:pr-12 pt-24 pb-16 overflow-hidden"
    >
      {/* Subtle ambient depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[460px] h-[460px] rounded-full bg-[#f4f4f3]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[5%] w-[360px] h-[360px] rounded-full bg-[#2f3644]/5 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center my-auto">
        {/* Left Column — Editorial Typography & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-xs sm:text-sm font-semibold tracking-[0.28em] text-[#525862] uppercase mb-5"
          >
            {profileData.uppercaseName}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.14] tracking-tight text-[#1b1d21] flex flex-col items-center lg:items-start gap-2"
          >
            {profileData.roleLines.map((line) => (
              <span
                key={line}
                className="inline-block bg-[#f4f4f3] px-3.5 py-1 shadow-[0_2px_12px_rgba(27,29,33,0.04)]"
              >
                {line}
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.6 }}
            className="max-w-lg mx-auto lg:mx-0 text-[#454b54] text-base sm:text-[17px] leading-7 mt-7 mb-8"
          >
            {profileData.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
          >
            <button
              type="button"
              onClick={onOpenCV}
              className="px-7 py-3 rounded-full bg-[#2f3644] text-[#f4f4f3] text-sm font-semibold hover:bg-[#222834] hover:-translate-y-0.5 transition-all duration-200 shadow-[0_10px_24px_rgba(47,54,68,0.22)] cursor-pointer"
            >
              Download CV
            </button>

            <a
              href="#contact"
              className="px-7 py-3 rounded-full border border-[#2f3644]/55 text-[#1b1d21] text-sm font-semibold hover:bg-[#2f3644] hover:text-[#f4f4f3] hover:border-[#2f3644] hover:-translate-y-0.5 transition-all duration-200"
            >
              Contact Me
            </a>

            <a
              href="#projects"
              className="px-4 py-3 text-sm font-semibold text-[#2f3644] hover:text-[#1b1d21] underline underline-offset-4 decoration-[#2f3644]/40 hover:decoration-[#1b1d21] transition"
            >
              View Projects ↓
            </a>
          </motion.div>

          {/* Direct Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="flex items-center justify-center lg:justify-start gap-6 mt-8 pt-6 border-t border-[#1b1d21]/10 max-w-md mx-auto lg:mx-0"
          >
            <a
              href={profileData.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[#454b54] hover:text-[#1b1d21] transition"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
              GitHub ↗
            </a>

            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[#454b54] hover:text-[#1b1d21] transition"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
              LinkedIn ↗
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column — Vertical Oval Editorial Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative group">
            <div className="w-64 h-84 sm:w-76 sm:h-98 lg:w-[340px] lg:h-[440px] rounded-full overflow-hidden bg-[#b9bbc0] shadow-[0_28px_60px_rgba(27,29,33,0.18)] ring-1 ring-[#1b1d21]/10">
              <img
                src={profile}
                alt="Sonu Kumar"
                className="w-full h-full object-cover object-top grayscale contrast-[1.06] group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-700 ease-out"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="hidden sm:flex flex-col items-center gap-2.5 absolute bottom-0 left-1/2 -translate-x-1/2 text-[#525862] hover:text-[#1b1d21] transition"
      >
        <span className="text-[10px] font-semibold tracking-[0.3em] uppercase">
          Scroll
        </span>
        <span className="w-px h-10 bg-[#525862]/50" />
      </motion.a>
    </section>
  );
}

export default Hero;
