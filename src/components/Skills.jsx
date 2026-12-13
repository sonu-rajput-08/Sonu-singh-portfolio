import { motion } from "framer-motion";
import { skillCategories } from "../data/portfolioData";

function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6 md:pl-24 md:pr-12 border-t border-[#1b1d21]/10"
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-mono-code uppercase tracking-[0.25em] text-[#525862] mb-3">
          02 / Capabilities
        </p>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#1b1d21]">
            <span className="bg-[#f4f4f3] px-3 py-0.5 inline-block">
              Technologies I Use
            </span>
          </h2>
          <p className="text-sm text-[#454b54] max-w-md">
            Structured across backend engineering, interactive UI development, and
            everyday developer tooling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillCategories.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              className="rounded-3xl bg-[#f4f4f3] border border-[#1b1d21]/10 p-6 sm:p-7 shadow-[0_10px_28px_rgba(27,29,33,0.06)] flex flex-col"
            >
              <div className="pb-4 mb-5 border-b border-[#1b1d21]/10">
                <span className="text-[11px] font-mono-code uppercase tracking-[0.2em] text-[#525862]">
                  0{groupIndex + 1}
                </span>
                <h3 className="font-display font-bold text-xl text-[#1b1d21] mt-1">
                  {group.category}
                </h3>
                <p className="text-xs text-[#525862] mt-1">{group.subtitle}</p>
              </div>

              <div className="space-y-3 flex-1">
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#e7e8ea]/80 border border-[#1b1d21]/6 hover:border-[#2f3644]/30 hover:bg-white transition"
                  >
                    <span className="font-semibold text-sm text-[#1b1d21]">
                      {skill.name}
                    </span>
                    <span className="text-[11px] font-mono-code text-[#525862]">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
