const CITY_IMAGE =
  "https://images.unsplash.com/photo-1619985726413-812a90b9429f?w=900&h=600&fit=crop&auto=format&q=80";

const HEADING = "'Sora', sans-serif";
const MONO = "'IBM Plex Mono', monospace";

const layers = [
  {
    period: "pre-1945",
    name: "Breslau",
    description:
      "A German city for centuries. Baroque, Prussian, Weimar. Bombed at the end of WWII and almost entirely destroyed as Soviet forces closed in.",
  },
  {
    period: "1945-1956",
    name: "Reconstruction",
    description:
      "The German population expelled. Polish settlers from Lwów and the eastern borderlands arrived. The city was rebuilt and renamed. A new identity imposed.",
  },
  {
    period: "1956-1989",
    name: "Communist Wrocław",
    description:
      "Soviet urban planning. Mass housing estates. State enterprises. The grey infrastructure of real socialism, still visible today in its bones.",
  },
  {
    period: "1989-2004",
    name: "Shock therapy and transformation",
    description:
      "Overnight price liberalisation, mass privatisation, unemployment spikes, and explosive entrepreneurial energy. A city learning the rules of capitalism in real time.",
  },
  {
    period: "2004-present",
    name: "European Wrocław",
    description:
      "EU accession. Structural funds. Rapid infrastructure development. A new civic identity, a growing university city, and a place catching up with Western Europe at speed.",
  },
];

export function WhyWroclaw() {
  return (
    <section id="why-wrocław" className="bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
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
              Why Wrocław?
            </p>
            <h2
              className="text-white leading-none mb-8"
              style={{
                fontFamily: HEADING,
                fontWeight: 800,
                fontSize: "clamp(34px, 4vw, 54px)",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
              }}
            >
              One city.
              <br />
              Five different
              <br />
              <span style={{ color: "#C8102E" }}>histories.</span>
            </h2>
            <p
              className="text-white/55 mb-12"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: 1.75,
              }}
            >
              Wrocław is a palimpsest. Every era left marks in its streets,
              its buildings, its names, its silences. That layering makes it
              one of the most instructive cities in Central Europe for
              understanding what modern Poland is and where it came from.
            </p>

            {/* Timeline */}
            <div className="space-y-0">
              {layers.map((layer) => (
                <div
                  key={layer.name}
                  className="border-t border-white/10 py-6 grid grid-cols-[100px_1fr] gap-6"
                >
                  <p
                    className="text-[#C8102E]"
                    style={{
                      fontFamily: MONO,
                      fontWeight: 500,
                      fontSize: "10px",
                      letterSpacing: "0.05em",
                      paddingTop: "3px",
                    }}
                  >
                    {layer.period}
                  </p>
                  <div>
                    <p
                      className="text-white mb-2"
                      style={{
                        fontFamily: HEADING,
                        fontWeight: 700,
                        fontSize: "18px",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {layer.name}
                    </p>
                    <p
                      className="text-white/45"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 400,
                        fontSize: "14px",
                        lineHeight: 1.65,
                      }}
                    >
                      {layer.description}
                    </p>
                  </div>
                </div>
              ))}
              <div className="border-t border-white/10" />
            </div>
          </div>

          {/* Right */}
          <div className="lg:sticky lg:top-24 flex flex-col gap-0">
            <div className="relative">
              <img
                src={CITY_IMAGE}
                alt="Wrocław market square with historic architecture"
                className="w-full object-cover"
                style={{
                  height: "360px",
                  filter: "grayscale(100%) brightness(0.6) contrast(1.1)",
                }}
              />
              <div
                className="absolute bottom-0 left-0 right-0"
                style={{ height: "40%", background: "linear-gradient(to top, rgba(200,16,46,0.25), transparent)" }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p
                  className="text-white"
                  style={{
                    fontFamily: MONO,
                    fontWeight: 500,
                    fontSize: "11px",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                  }}
                >
                  Wrocław Market Square
                </p>
                <p
                  className="text-white/45"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "12px",
                    marginTop: "2px",
                  }}
                >
                  Rebuilt 1945-1960 after wartime destruction
                </p>
              </div>
            </div>

            {/* Stats grid — corrected facts */}
            <div className="grid grid-cols-2 border-t border-white/10">
              {[
                { value: "1.2M", label: "Agglomeration population" },
                { value: "c. 1000", label: "Year established" },
                { value: "3rd", label: "Largest city in Poland" },
                { value: "30+", label: "Universities and colleges" },
              ].map(({ value, label }) => (
                <div key={label} className="border-b border-r border-white/10 p-5">
                  <p
                    className="text-white"
                    style={{
                      fontFamily: HEADING,
                      fontWeight: 700,
                      fontSize: "26px",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {value}
                  </p>
                  <p
                    className="text-white/35 uppercase mt-1"
                    style={{
                      fontFamily: MONO,
                      fontSize: "9px",
                      letterSpacing: "0.14em",
                    }}
                  >
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
