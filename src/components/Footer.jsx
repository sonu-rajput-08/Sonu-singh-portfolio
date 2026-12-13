import { profileData } from "../data/portfolioData";

function Footer({ onOpenCV }) {
  return (
    <>
      <footer className="border-t border-[#1b1d21]/10 py-10 px-6 md:pl-24 md:pr-12 pb-24 md:pb-10">
        <div className="max-w-6xl mx-auto flex items-center justify-center sm:justify-end text-xs text-[#525862]">
          <div className="flex items-center gap-5 font-mono-code">
            <a
              href={profileData.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#1b1d21] transition"
            >
              GitHub
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#1b1d21] transition"
            >
              LinkedIn
            </a>
            <a href="#home" className="hover:text-[#1b1d21] transition">
              Back to Top ↑
            </a>
          </div>
        </div>
      </footer>

      {/* Bottom-right floating action buttons (inspired by reference screenshot) */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenCV}
          title="View Resume"
          aria-label="View Resume"
          className="w-11 h-11 rounded-full bg-[#2f3644] text-[#f4f4f3] flex items-center justify-center shadow-[0_10px_24px_rgba(27,29,33,0.22)] hover:bg-[#222834] hover:-translate-y-0.5 transition cursor-pointer"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
        </button>

        <a
          href="#home"
          title="Back to Top"
          aria-label="Back to Top"
          className="w-11 h-11 rounded-full bg-[#2f3644] text-[#f4f4f3] flex items-center justify-center shadow-[0_10px_24px_rgba(27,29,33,0.22)] hover:bg-[#222834] hover:-translate-y-0.5 transition"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </a>
      </div>
    </>
  );
}

export default Footer;
