import { TrendingUp, Building2, DollarSign, Globe, BarChart2, MapPin } from "lucide-react";

const HEADING = "'Sora', sans-serif";
const MONO = "'IBM Plex Mono', monospace";

const themes = [
  {
    icon: TrendingUp,
    title: "How Poland changed after 1989",
    description:
      "Understand what 'shock therapy' meant in practice: overnight price liberalisation, privatisation waves, the collapse of state enterprises and the explosion of small-business capitalism.",
    tag: "Economics",
  },
  {
    icon: Building2,
    title: "Why Wrocław has German and Polish layers",
    description:
      "Read the city's architecture as a text. What survived, what was deliberately preserved, what was erased, and what the choices say about Polish national identity in the post-war period.",
    tag: "Memory",
  },
  {
    icon: DollarSign,
    title: "How capitalism reshaped Polish cities",
    description:
      "From grey socialist urban fabric to shopping malls, glass towers, and privatised public space. The spatial logic of post-communist urbanism and what it reveals about the transition.",
    tag: "Urbanism",
  },
  {
    icon: Globe,
    title: "What EU integration changed",
    description:
      "Structural funds, open borders, a new labour market, European regulatory frameworks, and the political backlash they eventually produced. The contradictions of Poland's European moment.",
    tag: "Politics",
  },
  {
    icon: BarChart2,
    title: "Why Poland attracts new attention today",
    description:
      "One of the fastest-growing economies in Europe over thirty years. A defence hub. A reshaped geopolitical actor. Why the world is watching Poland and what the data actually shows.",
    tag: "Geopolitics",
  },
  {
    icon: MapPin,
    title: "How everyday urban life reflects change",
    description:
      "Cafés where state enterprises stood. Streets renamed after anti-communist heroes. A new cathedral district. How ordinary city life carries the weight of extraordinary political history.",
    tag: "Everyday Life",
  },
];

export function WhatYouLearn() {
  return (
    <section id="experience" className="bg-white">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 py-24">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <p
              className="text-[#C8102E] mb-4 uppercase"
              style={{
                fontFamily: MONO,
                fontWeight: 500,
                fontSize: "10px",
                letterSpacing: "0.2em",
              }}
            >
              What you will understand
            </p>
            <h2
              className="text-[#0a0a0a] leading-none"
              style={{
                fontFamily: HEADING,
                fontWeight: 800,
                fontSize: "clamp(34px, 4vw, 52px)",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
              }}
            >
              Six themes.
              <br />
              One city's story.
            </h2>
          </div>
          <p
            className="text-[#0a0a0a]/45 max-w-xs"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "14px",
              lineHeight: 1.7,
            }}
          >
            Each stop on the walk anchors a larger idea, so you leave with
            frameworks, not just facts.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-[#0a0a0a]/10">
          {themes.map(({ icon: Icon, title, description, tag }) => (
            <div
              key={title}
              className="border-b border-r border-[#0a0a0a]/10 p-8 group hover:bg-[#0a0a0a] transition-colors duration-200"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="p-2.5 border border-[#0a0a0a]/12 group-hover:border-white/15">
                  <Icon size={16} className="text-[#C8102E]" />
                </div>
                <span
                  className="text-[#0a0a0a]/30 group-hover:text-white/25 uppercase"
                  style={{
                    fontFamily: MONO,
                    fontSize: "9px",
                    letterSpacing: "0.15em",
                  }}
                >
                  {tag}
                </span>
              </div>
              <h3
                className="text-[#0a0a0a] group-hover:text-white mb-3"
                style={{
                  fontFamily: HEADING,
                  fontWeight: 700,
                  fontSize: "19px",
                  lineHeight: 1.15,
                  letterSpacing: "-0.01em",
                }}
              >
                {title}
              </h3>
              <p
                className="text-[#0a0a0a]/50 group-hover:text-white/50"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: "14px",
                  lineHeight: 1.7,
                }}
              >
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
