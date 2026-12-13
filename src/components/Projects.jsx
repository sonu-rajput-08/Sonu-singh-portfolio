import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projectsData } from "../data/portfolioData";

function ProjectPreview({ index, category, title }) {
  return (
    <div className="relative h-44 rounded-2xl bg-[#2f3644] text-[#f4f4f3] p-5 flex flex-col justify-between overflow-hidden">
      {/* Subtle architectural grid pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "radial-gradient(#f4f4f3 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        </div>
        <span className="text-[11px] font-mono-code tracking-wider px-2.5 py-0.5 rounded-full bg-white/10 text-[#e4e6eb]">
          {category}
        </span>
      </div>

      <div className="relative z-10 flex items-end justify-between gap-4">
        <p className="font-display font-bold text-lg leading-snug text-white max-w-[80%]">
          {title}
        </p>
        <span className="font-mono-code text-3xl font-bold text-white/25 select-none">
          {index}
        </span>
      </div>
    </div>
  );
}

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="py-24 px-6 md:pl-24 md:pr-12 border-t border-[#1b1d21]/10 bg-[#c4c6c9]/55"
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-mono-code uppercase tracking-[0.25em] text-[#525862] mb-3">
          03 / Selected Work
        </p>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#1b1d21]">
            <span className="bg-[#f4f4f3] px-3 py-0.5 inline-block">
              Featured Projects
            </span>
          </h2>
          <p className="text-sm text-[#454b54] max-w-md">
            Practical applications built across Java backends, SQL databases, and
            responsive React frontends.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projectsData.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl bg-[#f4f4f3] border border-[#1b1d21]/10 p-5 shadow-[0_10px_28px_rgba(27,29,33,0.06)] flex flex-col justify-between transition"
            >
              <div>
                <ProjectPreview
                  index={project.index}
                  category={project.category}
                  title={project.title}
                />

                <h3 className="font-display text-xl font-bold text-[#1b1d21] mt-5 mb-2.5">
                  {project.title}
                </h3>

                <p className="text-sm text-[#454b54] leading-6 mb-5">
                  {project.summary}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-full bg-[#e3e4e7] text-[#2f3644] text-xs font-mono-code font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#1b1d21]/10">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-semibold text-[#1b1d21] hover:text-[#2f3644] underline underline-offset-4 decoration-[#1b1d21]/30 hover:decoration-[#1b1d21] transition cursor-pointer"
                  >
                    Inspect Details
                  </button>

                  <div className="flex items-center gap-3.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        {...(project.liveUrl.startsWith("http")
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#2f3644] hover:text-[#1b1d21] transition"
                      >
                        Live Site ↗
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono-code text-[#525862] hover:text-[#1b1d21] transition"
                    >
                      GitHub ↗
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1b1d21]/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-[#f4f4f3] text-[#1b1d21] p-6 sm:p-8 shadow-2xl border border-[#1b1d21]/10"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-[11px] font-mono-code uppercase tracking-[0.2em] text-[#525862]">
                    Project {selectedProject.index} · {selectedProject.category}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-[#1b1d21] mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="w-8 h-8 rounded-full border border-[#1b1d21]/15 flex items-center justify-center text-sm hover:bg-[#1b1d21]/10 transition cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <p className="text-sm text-[#454b54] leading-6 mb-5">
                {selectedProject.summary}
              </p>

              <div className="mb-6">
                <p className="text-xs font-mono-code uppercase tracking-[0.2em] text-[#525862] mb-2.5">
                  Key Highlights
                </p>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[#2f3644]"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#2f3644] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#1b1d21]/10">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tech.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-full bg-[#e3e4e7] text-[#2f3644] text-xs font-mono-code"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      onClick={() => setSelectedProject(null)}
                      {...(selectedProject.liveUrl.startsWith("http")
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                      className="px-4 py-2 rounded-full border border-[#2f3644] text-[#1b1d21] text-xs font-semibold hover:bg-[#2f3644] hover:text-[#f4f4f3] transition"
                    >
                      Live Site ↗
                    </a>
                  )}
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-full bg-[#2f3644] text-[#f4f4f3] text-xs font-semibold hover:bg-[#222834] transition"
                  >
                    View on GitHub ↗
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Projects;
