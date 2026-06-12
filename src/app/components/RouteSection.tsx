import { Clock, Users, Globe, MapPin, CheckCircle } from "lucide-react";

const HEADING = "'Sora', sans-serif";
const MONO = "'IBM Plex Mono', monospace";

const stops = [
  { num: "01", name: "Rynek — Market Square", note: "Start point. What the square's reconstruction says about memory and politics." },
  { num: "02", name: "Old Town periphery", note: "The transition zone between pre-war Breslau and post-war Polish Wrocław." },
  { num: "03", name: "Communist-era housing", note: "Mass housing estates and the spatial logic of real socialism." },
  { num: "04", name: "Post-1989 commercial zone", note: "Where state enterprises became shopping centres and office blocks." },
  { num: "05", name: "EU-funded infrastructure", note: "What structural funds built, and what they signal about Poland's European trajectory." },
  { num: "06", name: "University district", note: "Student migration and Wrocław as an intellectual capital of new Poland." },
];

const details = [
  { icon: Clock, label: "Duration", value: "2 hours" },
  { icon: Globe, label: "Language", value: "English" },
  { icon: Users, label: "Group size", value: "Max 8 / private" },
  { icon: MapPin, label: "Meeting point", value: "Market Square" },
];

export function RouteSection() {
  return (
    <section id="route" style={{ background: "#f5f5f5" }}>
      <div className="max-w-7xl mx-auto px-8 lg:px-16 py-24">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Route stops */}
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
              Route and Format
            </p>
            <h2
              className="text-[#0a0a0a] leading-none mb-10"
              style={{
                fontFamily: HEADING,
                fontWeight: 800,
                fontSize: "clamp(34px, 4vw, 52px)",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
              }}
            >
              Six stops.
              <br />
              Two hours.
              <br />
              <span style={{ color: "#C8102E" }}>One framework.</span>
            </h2>

            <div className="space-y-0">
              {stops.map((stop) => (
                <div
                  key={stop.num}
                  className="border-t border-[#0a0a0a]/10 py-5 grid grid-cols-[48px_1fr] gap-4"
                >
                  <p
                    className="text-[#C8102E]"
                    style={{
                      fontFamily: MONO,
                      fontWeight: 600,
                      fontSize: "12px",
                      letterSpacing: "0.08em",
                      paddingTop: "2px",
                    }}
                  >
                    {stop.num}
                  </p>
                  <div>
                    <p
                      className="text-[#0a0a0a]"
                      style={{
                        fontFamily: HEADING,
                        fontWeight: 700,
                        fontSize: "17px",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {stop.name}
                    </p>
                    <p
                      className="text-[#0a0a0a]/45 mt-0.5"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "13px",
                        lineHeight: 1.5,
                      }}
                    >
                      {stop.note}
                    </p>
                  </div>
                </div>
              ))}
              <div className="border-t border-[#0a0a0a]/10" />
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col gap-8">
            {/* Practical details */}
            <div className="grid grid-cols-2 gap-0 border border-[#0a0a0a]/10">
              {details.map(({ icon: Icon, label, value }) => (
                <div key={label} className="border-b border-r border-[#0a0a0a]/10 p-6">
                  <Icon size={15} className="text-[#C8102E] mb-3" />
                  <p
                    className="text-[#0a0a0a]"
                    style={{
                      fontFamily: HEADING,
                      fontWeight: 700,
                      fontSize: "18px",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {value}
                  </p>
                  <p
                    className="text-[#0a0a0a]/35 uppercase mt-1"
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

            {/* Who it's for */}
            <div className="bg-[#0a0a0a] p-8">
              <p
                className="text-[#C8102E] uppercase mb-5"
                style={{
                  fontFamily: MONO,
                  fontWeight: 500,
                  fontSize: "10px",
                  letterSpacing: "0.2em",
                }}
              >
                Designed for
              </p>
              <div className="space-y-3">
                {[
                  "Foreign visitors and politically curious travellers",
                  "Expats and professionals living in Poland",
                  "Historians, economists, and political scientists",
                  "Journalists, researchers, and academics",
                  "Students and anyone who wants to understand, not just visit",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle size={13} className="text-[#C8102E] mt-0.5 shrink-0" />
                    <p
                      className="text-white/65"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "14px",
                        lineHeight: 1.5,
                      }}
                    >
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
