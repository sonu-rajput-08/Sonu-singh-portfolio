import { AnimatePresence, motion } from "framer-motion";
import {
  educationData,
  profileData,
  projectsData,
  skillCategories,
} from "../data/portfolioData";

function ResumeSectionHeading({ title }) {
  return (
    <h4 className="text-xs font-bold uppercase tracking-wide text-[#111827] border-b border-[#111827] pb-0.5 mb-2">
      {title}
    </h4>
  );
}

function ResumeModal({ isOpen, onClose }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1b1d21]/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white text-[#111827] shadow-2xl border border-[#1b1d21]/15"
          >
            {/* Modal Toolbar */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-3.5 bg-[#f4f4f3]/95 backdrop-blur-md border-b border-[#1b1d21]/10">
              <div>
                <p className="text-[11px] font-mono-code uppercase tracking-[0.2em] text-[#525862]">
                  Resume Preview
                </p>
                <h3 className="font-display font-bold text-base text-[#1b1d21]">
                  {profileData.name}
                </h3>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2f3644] text-[#f4f4f3] text-xs font-semibold hover:bg-[#222834] transition cursor-pointer"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="w-8 h-8 rounded-full border border-[#1b1d21]/15 flex items-center justify-center text-[#1b1d21] hover:bg-[#1b1d21]/10 transition cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Clean Single-Column Resume Sheet */}
            <div
              id="cv-printable"
              className="bg-white text-[#111827] px-6 sm:px-10 py-7 sm:py-9 space-y-5 text-[13px] leading-relaxed"
            >
              {/* Centered Resume Header */}
              <header className="text-center space-y-1">
                <h1 className="text-2xl font-bold tracking-tight text-[#111827]">
                  {profileData.name}
                </h1>
                <p className="text-xs text-[#1f2937] flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5">
                  <span>{profileData.shortRole}</span>
                  <span>|</span>
                  <a
                    href={`mailto:${profileData.email}`}
                    className="hover:underline"
                  >
                    {profileData.email}
                  </a>
                  <span>|</span>
                  <a
                    href={profileData.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#1d4ed8] hover:underline"
                  >
                    LinkedIn
                  </a>
                  <span>|</span>
                  <a
                    href={profileData.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#1d4ed8] hover:underline"
                  >
                    GitHub
                  </a>
                  <span>|</span>
                  <a
                    href="#home"
                    onClick={onClose}
                    className="text-[#1d4ed8] hover:underline"
                  >
                    Portfolio
                  </a>
                </p>
              </header>

              {/* Summary */}
              <section>
                <ResumeSectionHeading title="Summary" />
                <p className="text-xs sm:text-[13px] text-[#1f2937] leading-5">
                  {profileData.tagline}
                </p>
              </section>

              {/* Skills */}
              <section>
                <ResumeSectionHeading title="Skills" />
                <div className="space-y-1 text-xs sm:text-[13px] text-[#1f2937]">
                  {skillCategories.map((group) => (
                    <p key={group.category}>
                      <span className="font-bold text-[#111827]">
                        {group.category}:{" "}
                      </span>
                      <span className="italic">
                        {group.items.map((item) => item.name).join(", ")}
                      </span>
                    </p>
                  ))}
                </div>
              </section>

              {/* Projects */}
              <section>
                <ResumeSectionHeading title="Projects" />
                <div className="space-y-3">
                  {projectsData.map((proj) => {
                    const href = proj.liveUrl || proj.github;
                    const isExternal = href.startsWith("http");
                    return (
                      <div key={proj.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <a
                            href={href}
                            onClick={isExternal ? undefined : onClose}
                            {...(isExternal
                              ? { target: "_blank", rel: "noreferrer" }
                              : {})}
                            className="font-semibold text-[#1d4ed8] hover:underline"
                          >
                            {proj.title}
                          </a>
                          <span className="text-xs italic text-[#374151]">
                            {proj.category}
                          </span>
                        </div>
                        <p className="text-xs italic text-[#374151] mb-1">
                          {proj.tech.join(" • ")}
                        </p>
                        <ul className="list-disc pl-5 space-y-0.5 text-xs sm:text-[13px] text-[#1f2937]">
                          {proj.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Education */}
              <section>
                <ResumeSectionHeading title="Education" />
                <div className="space-y-2.5">
                  {educationData.map((edu) => (
                    <div key={edu.degree}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-bold text-[#111827]">{edu.degree}</p>
                        <p className="text-xs font-semibold text-[#111827]">
                          {edu.period}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs italic text-[#374151] mb-1">
                        <p>{edu.field}</p>
                        <p>{edu.status}</p>
                      </div>
                      <ul className="list-disc pl-5 space-y-0.5 text-xs sm:text-[13px] text-[#1f2937]">
                        <li>
                          <span className="font-semibold text-[#111827]">
                            Coursework:{" "}
                          </span>
                          {edu.coursework.join(", ")}
                        </li>
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ResumeModal;
