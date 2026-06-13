const HOST_IMAGE =
  "https://images.unsplash.com/photo-1690799453319-6929c4d9385a?w=600&h=800&fit=crop&auto=format&q=80";

const HEADING = "'Sora', sans-serif";
const MONO = "'IBM Plex Mono', monospace";

export function HostSection() {
  return (
    <section id="about" className="bg-white border-t border-black/8">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 py-24 grid lg:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <div className="relative order-2 lg:order-1">
          <img
            src={HOST_IMAGE}
            alt="Wrocław street scene"
            className="w-full object-cover"
            style={{ height: "480px", filter: "grayscale(20%) contrast(1.05)" }}
          />
          <div className="absolute top-0 left-0 w-1 h-full bg-[#C8102E]" />
        </div>

        {/* Text */}
        <div className="order-1 lg:order-2">
          <p
            className="text-[#C8102E] mb-6 uppercase"
            style={{ fontFamily: MONO, fontWeight: 500, fontSize: "10px", letterSpacing: "0.2em" }}
          >
            About the Host
          </p>
          <h2
            className="text-[#0a0a0a] leading-none mb-8"
            style={{ fontFamily: HEADING, fontWeight: 800, fontSize: "clamp(32px, 3.5vw, 48px)", lineHeight: 0.95, letterSpacing: "-0.02em" }}
          >
            A local lens
            <br />
            on a <span style={{ color: "#C8102E" }}>European</span>
            <br />
            story.
          </h2>
          <div
            className="space-y-5 text-[#0a0a0a]/65"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400, fontSize: "15px", lineHeight: 1.75 }}
          >
            <p>
              Hey! My name is Mateusz. I was born and raised in Wrocław,
              and I am a European Studies graduate from KU Leuven,
              specialising in Central and Eastern Europe and Economics.
            </p>
            <p>
              I created this walk for people who want to understand
              Poland's transformation through the city I grew up in.
              Wrocław is not only beautiful, it is also a tool through
              which it is possible to understand Polish post-war
              reconstruction, communism, the transition to capitalism,
              EU integration, memory, migration, and the everyday
              contradictions of modern Poland.
            </p>
            <p>
              I did not prepare this walk as a standard sightseeing tour
              or a lecture. My aim is for you to understand what the city
              reveals about Poland: where it comes from, how it changed,
              and where it may be going.
            </p>
            <p>
              Having lived in 3+ European countries and grown up around
              the international community here, I have a sense of what
              visitors may already know about Poland, and what often
              feels surprising or familiar compared with Western
              countries. The walk combines historical context with
              personal, strange, and sometimes funny stories passed down
              through my family, which has seen it all through its ties
              with the city.
            </p>
          </div>

          {/* Credentials */}
          <div className="mt-10 grid grid-cols-2 gap-0 border border-[#0a0a0a]/10">
            {[
              { value: "European Studies", label: "Degree" },
              { value: "Wrocław native, 3+ countries", label: "Background" },
              { value: "CEE and Economics", label: "Focus" },
              { value: "Polish and English", label: "Languages" },
            ].map(({ value, label }) => (
              <div key={label} className="border-b border-r border-[#0a0a0a]/10 p-4">
                <p className="text-[#0a0a0a]" style={{ fontFamily: HEADING, fontWeight: 700, fontSize: "15px", letterSpacing: "-0.01em" }}>
                  {value}
                </p>
                <p className="text-[#0a0a0a]/35 uppercase mt-0.5" style={{ fontFamily: MONO, fontSize: "9px", letterSpacing: "0.14em" }}>
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
