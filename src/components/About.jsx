import { motion } from "framer-motion";

const quickFacts = [
  {
    label: "Primary Stack",
    value: "Java, Spring Boot & React,NodeJs",
    detail: "End-to-end REST APIs and responsive interfaces",
  },
  {
    label: "Database Layer",
    value: "SQL & JDBC",
    detail: "Relational modeling, queries, and data integrity",
  },
  {
    label: "Academic Track",
    value: "B.Tech CSE (2023 — 2027)",
    detail: "Focused on DSA, OOP, and software systems,Webdevelopment",
  },
];

function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 md:pl-24 md:pr-12 border-t border-[#1b1d21]/10 bg-[#c4c6c9]/55"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-mono-code uppercase tracking-[0.25em] text-[#525862] mb-3">
            01 / About Me
          </p>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#1b1d21] mb-12">
            <span className="bg-[#f4f4f3] px-3 py-0.5 inline-block">
              Who I Am
            </span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6 text-[#343a44] text-base sm:text-lg leading-8">
              <p>
                I&apos;m <strong className="font-semibold text-[#1b1d21]">Sonu Kumar</strong>, a
                Computer Science &amp; Engineering undergraduate and software developer
                passionate about turning practical problems into clean, maintainable
                applications.
              </p>
              <p>
                My core toolkit spans <strong className="font-semibold text-[#1b1d21]">Java,
                  Spring Boot, React, JavaScript,NodeJs, SQL, JDBC, and Tailwind CSS</strong>. Whether
                designing relational database schemas or crafting responsive frontend
                experiences, I focus on clarity, structure, and real-world usability.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-3.5">
              {quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="p-5 rounded-2xl bg-[#f4f4f3] border border-[#1b1d21]/10 shadow-[0_6px_20px_rgba(27,29,33,0.05)]"
                >
                  <p className="text-[11px] font-mono-code uppercase tracking-[0.2em] text-[#525862]">
                    {fact.label}
                  </p>
                  <p className="font-display font-bold text-base text-[#1b1d21] mt-1">
                    {fact.value}
                  </p>
                  <p className="text-xs text-[#525862] mt-1">{fact.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
