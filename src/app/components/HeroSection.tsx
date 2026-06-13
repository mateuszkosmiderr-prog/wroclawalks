const HERO_IMAGE =
  "https://images.unsplash.com/photo-1626826023333-bb7df9facc2b?w=1800&h=1100&fit=crop&auto=format&q=80";

const HEADING = "'Sora', sans-serif";
const MONO = "'IBM Plex Mono', monospace";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col"
      style={{ background: "#0a0a0a" }}
    >
      {/* Background image — grayscale */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="Wrocław architecture along the Oder river"
          className="w-full h-full object-cover"
          style={{ filter: "grayscale(100%) contrast(1.1) brightness(0.42)" }}
        />
      </div>

      {/* Thin left red vertical accent */}
      <div
        className="absolute top-0 left-0 bottom-0 hidden lg:block"
        style={{ width: "3px", background: "#C8102E" }}
      />

      {/* Content */}
      <div className="relative flex-1 flex flex-col justify-end max-w-7xl mx-auto w-full px-8 lg:px-16 pb-20 pt-28">
        {/* Label row */}
        <div className="flex items-center gap-5 mb-10">
          <span
            className="text-[#C8102E]"
            style={{
              fontFamily: MONO,
              fontWeight: 500,
              fontSize: "10px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            Wrocław, Poland
          </span>
          <div className="h-px w-12 bg-[#C8102E]/50" />
          <span
            className="text-white/35"
            style={{
              fontFamily: MONO,
              fontWeight: 400,
              fontSize: "10px",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            Walking Experience
          </span>
        </div>

        {/* Main headline */}
        <h1
          className="text-white leading-none mb-2"
          style={{
            fontFamily: HEADING,
            fontWeight: 800,
            fontSize: "clamp(52px, 8.5vw, 112px)",
            lineHeight: 0.92,
            letterSpacing: "-0.02em",
          }}
        >
          Understand
          <br />
          <span style={{ color: "#C8102E" }}>Poland</span>
          <br />
          through Wrocław.
        </h1>

        {/* Subheading + CTA row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mt-10">
          <p
            className="text-white/65 max-w-lg"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 300,
              fontSize: "17px",
              lineHeight: 1.7,
            }}
          >
            A walking experience about memory, capitalism, post-1989
            transformation, and the rise of modern Poland: for travellers
            who want to understand it.
          </p>

          <a
            href="#booking"
            className="inline-block bg-[#C8102E] text-white px-8 py-4 transition-all hover:bg-white hover:text-[#C8102E] self-start lg:self-auto"
            style={{
              fontFamily: MONO,
              fontWeight: 500,
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            Book the Walk
          </a>
        </div>
      </div>

      {/* Bottom stats strip */}
      <div
        className="relative border-t border-white/10"
        style={{ background: "rgba(0,0,0,0.65)" }}
      >
        <div className="max-w-7xl mx-auto px-8 lg:px-16 py-5 grid grid-cols-2 md:grid-cols-3 gap-6">
          {[
            { value: "3 hrs", label: "Duration" },
            { value: "English", label: "Language" },
            { value: "Max 8", label: "Group Size" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p
                className="text-white"
                style={{
                  fontFamily: HEADING,
                  fontWeight: 700,
                  fontSize: "20px",
                  letterSpacing: "-0.01em",
                }}
              >
                {value}
              </p>
              <p
                className="text-white/35 uppercase"
                style={{
                  fontFamily: MONO,
                  fontSize: "9px",
                  letterSpacing: "0.16em",
                }}
              >
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
