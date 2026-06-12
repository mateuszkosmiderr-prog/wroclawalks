const HEADING = "'Sora', sans-serif";
const MONO = "'IBM Plex Mono', monospace";

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 py-12">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-5 h-5 flex flex-col overflow-hidden border border-white/15">
                <div className="flex-1 bg-white/10" />
                <div className="flex-1 bg-[#C8102E]" />
              </div>
              <span
                className="text-white"
                style={{
                  fontFamily: HEADING,
                  fontWeight: 800,
                  fontSize: "13px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Through Wrocław
              </span>
            </div>
            <p
              className="text-white/30 max-w-xs"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                lineHeight: 1.65,
              }}
            >
              A walking experience about memory, capitalism, and Poland's
              transformation after 1989.
            </p>
          </div>

          {/* Links */}
          <div>
            <p
              className="text-white/25 uppercase mb-4"
              style={{
                fontFamily: MONO,
                fontSize: "9px",
                letterSpacing: "0.2em",
              }}
            >
              Navigation
            </p>
            <div className="flex flex-col gap-2.5">
              {[
                "Experience",
                "Why Wrocław",
                "What You Will Understand",
                "Route and Format",
                "About",
                "Book the Walk",
              ].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(/\s/g, "-").replace(/[^a-z-]/g, "")}`}
                  className="text-white/45 hover:text-white transition-colors"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                  }}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p
              className="text-white/25 uppercase mb-4"
              style={{
                fontFamily: MONO,
                fontSize: "9px",
                letterSpacing: "0.2em",
              }}
            >
              Contact
            </p>
            <div className="flex flex-col gap-3">
              {[
                { label: "Email", value: "hello@throughwroclaw.com" },
                { label: "Instagram", value: "@throughwroclaw" },
                { label: "WhatsApp", value: "+48 000 000 000" },
                { label: "Location", value: "Wrocław, Poland" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p
                    className="text-white/20 uppercase"
                    style={{
                      fontFamily: MONO,
                      fontSize: "9px",
                      letterSpacing: "0.14em",
                    }}
                  >
                    {label}
                  </p>
                  <p
                    className="text-white/50"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "13px",
                    }}
                  >
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p
            className="text-white/20"
            style={{
              fontFamily: MONO,
              fontSize: "10px",
              letterSpacing: "0.08em",
            }}
          >
            © 2024 Through Wrocław. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 flex flex-col overflow-hidden">
              <div className="flex-1 bg-white/15" />
              <div className="flex-1 bg-[#C8102E]" />
            </div>
            <p
              className="text-white/20"
              style={{
                fontFamily: MONO,
                fontSize: "10px",
                letterSpacing: "0.08em",
              }}
            >
              Wrocław, Poland
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
