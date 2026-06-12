import { useState } from "react";
import { Menu, X } from "lucide-react";

const MONO = "'IBM Plex Mono', monospace";
const HEADING = "'Sora', sans-serif";

export function NavBar() {
  const [open, setOpen] = useState(false);

  const links = ["Experience", "Why Wrocław", "Route", "About", "Book"];

  return (
    <nav
      style={{ fontFamily: "'Inter', sans-serif" }}
      className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-black/10"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-14">
        <a href="#" className="flex items-center gap-3">
          <div className="w-5 h-5 flex flex-col overflow-hidden border border-black/20">
            <div className="flex-1 bg-white" />
            <div className="flex-1 bg-[#C8102E]" />
          </div>
          <span
            style={{
              fontFamily: HEADING,
              fontWeight: 800,
              fontSize: "13px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
            className="text-[#0a0a0a]"
          >
            Through Wrocław
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) =>
            link === "Book" ? (
              <a
                key={link}
                href="#booking"
                className="bg-[#C8102E] text-white px-5 py-2 transition-opacity hover:opacity-90"
                style={{
                  fontFamily: MONO,
                  fontWeight: 500,
                  fontSize: "11px",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {link}
              </a>
            ) : (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s/g, "-")}`}
                className="text-[#0a0a0a]/60 hover:text-[#0a0a0a] transition-colors"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: "13px",
                }}
              >
                {link}
              </a>
            )
          )}
        </div>

        <button
          className="md:hidden text-[#0a0a0a]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-black/10 px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s/g, "-")}`}
              className="text-[#0a0a0a] py-1 border-b border-black/5"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: "14px",
              }}
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
