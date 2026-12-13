import { motion } from "framer-motion";
import { educationData } from "../data/portfolioData";

function Education() {
  return (
    <section
      id="education"
      className="py-24 px-6 md:pl-24 md:pr-12 border-t border-[#1b1d21]/10"
    >
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-mono-code uppercase tracking-[0.25em] text-[#525862] mb-3">
          04 / Education
        </p>

        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#1b1d21] mb-12">
          <span className="bg-[#f4f4f3] px-3 py-0.5 inline-block">
            Academic Background
          </span>
        </h2>

        <div className="space-y-6">
          {educationData.map((edu) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl bg-[#f4f4f3] border border-[#1b1d21]/10 p-6 sm:p-8 shadow-[0_10px_28px_rgba(27,29,33,0.06)]"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#1b1d21]/10">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#2f3644] text-[#f4f4f3] text-[11px] font-mono-code mb-3">
                    {edu.status}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1b1d21]">
                    {edu.degree}
                  </h3>
                  <p className="text-base font-medium text-[#454b54] mt-1">
                    {edu.field}
                  </p>
                </div>

                <div className="md:text-right">
                  <p className="text-xs font-mono-code uppercase tracking-wider text-[#525862]">
                    Duration
                  </p>
                  <p className="font-display font-bold text-lg text-[#1b1d21] mt-0.5">
                    {edu.period}
                  </p>
                </div>
              </div>

              <div className="pt-6">
                <p className="text-xs font-mono-code uppercase tracking-[0.2em] text-[#525862] mb-3">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {edu.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-3.5 py-1.5 rounded-full bg-[#e3e4e7] text-[#2f3644] text-xs font-medium"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
