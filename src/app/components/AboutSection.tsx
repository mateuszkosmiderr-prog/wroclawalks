const WALK_IMAGE =
  "https://images.unsplash.com/photo-1563177978-4c5ffc081b2a?w=900&h=700&fit=crop&auto=format&q=80";

const HEADING = "'Sora', sans-serif";
const MONO = "'IBM Plex Mono', monospace";

export function AboutSection() {
  return (
    <section id="experience" className="bg-white border-t border-black/8">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 py-24 grid lg:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <div>
          <p
            className="text-[#C8102E] mb-6 uppercase"
            style={{
              fontFamily: MONO,
              fontWeight: 500,
              fontSize: "10px",
              letterSpacing: "0.2em",
            }}
          >
            About the Experience
          </p>
          <h2
            className="text-[#0a0a0a] leading-none mb-8"
            style={{
              fontFamily: HEADING,
              fontWeight: 800,
              fontSize: "clamp(36px, 4.5vw, 58px)",
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
            }}
          >
            Two hours.
            <br />
            Three decades of
            <br />
            <span style={{ color: "#C8102E" }}>transformation.</span>
          </h2>
          <div
            className="space-y-5 text-[#0a0a0a]/70"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: "16px",
              lineHeight: 1.75,
            }}
          >
            <p>
              This is a two-hour walking experience through the streets,
              squares, and buildings of Wrocław, designed for people who
              want to understand what happened to Poland after the fall of
              communism in 1989.
            </p>
            <p>
              The walk combines political history, economic analysis, urban
              memory, and everyday life. You will read the city differently
              by the time you finish, seeing in its architecture, its
              commercial zones, its monuments and absences, the story of one
              of Europe's most dramatic national transformations.
            </p>
            <p>
              Suitable for foreign visitors, politically curious travellers,
              expats, professionals, and students who find cities more
              interesting when you know what they are made of.
            </p>
          </div>
        </div>

        {/* Image */}
        <div className="relative">
          <img
            src={WALK_IMAGE}
            alt="People walking in Wrocław city streets"
            className="w-full object-cover"
            style={{
              height: "520px",
              filter: "grayscale(30%) contrast(1.05)",
            }}
          />
          <div className="absolute bottom-0 right-0 w-16 h-16 bg-[#C8102E]" />
        </div>
      </div>
    </section>
  );
}
