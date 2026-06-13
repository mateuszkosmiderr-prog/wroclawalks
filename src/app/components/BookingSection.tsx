import { useForm, ValidationError } from "@formspree/react";
import { Mail, Instagram, MessageCircle, Send, Loader2 } from "lucide-react";

const HEADING = "'Sora', sans-serif";
const MONO = "'IBM Plex Mono', monospace";

export function BookingSection() {
  const [state, handleSubmit] = useForm("mykabdrr");

  return (
    <section id="booking" className="bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-8 lg:px-16 py-24">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <p
              className="text-[#C8102E] mb-6 uppercase"
              style={{ fontFamily: MONO, fontWeight: 500, fontSize: "10px", letterSpacing: "0.2em" }}
            >
              Book the Walk
            </p>
            <h2
              className="text-white leading-none mb-8"
              style={{ fontFamily: HEADING, fontWeight: 800, fontSize: "clamp(36px, 5vw, 64px)", lineHeight: 0.92, letterSpacing: "-0.02em" }}
            >
              Book your
              <br />
              Wrocław
              <br />
              <span style={{ color: "#C8102E" }}>walking</span>
              <br />
              experience.
            </h2>
            <p
              className="text-white/45 max-w-sm mb-12"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", lineHeight: 1.7 }}
            >
              Available for private walks and small groups. Flexible
              scheduling. Reach out through any of the channels below,
              or fill in the form.
            </p>

            <div className="space-y-3 mb-10">
              {[
                { icon: Mail, label: "Email", value: "hello@wroclawalks.com", href: "mailto:hello@wroclawalks.com" },
                { icon: Instagram, label: "Instagram", value: "@wroclawalks", href: "https://instagram.com/wroclawalks" },
                { icon: MessageCircle, label: "Mobile / WhatsApp", value: "+48 601 660 193", href: "https://wa.me/48601660193" },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-center gap-4 group border border-white/10 px-5 py-4 hover:border-[#C8102E] transition-colors"
                >
                  <Icon size={14} className="text-[#C8102E]" />
                  <div>
                    <p className="text-white/30 uppercase" style={{ fontFamily: MONO, fontSize: "9px", letterSpacing: "0.14em" }}>
                      {label}
                    </p>
                    <p className="text-white/80 group-hover:text-[#C8102E] transition-colors" style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", fontWeight: 500 }}>
                      {value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Pricing note */}
            <p
              className="text-white/25 border-t border-white/10 pt-6"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", lineHeight: 1.6 }}
            >
              Pricing is provided after the enquiry, depending on group size, format, and any requested extension.
            </p>
          </div>

          {/* Right — form */}
          <div className="border border-white/10 p-8">
            {state.succeeded ? (
              <div className="flex flex-col items-center justify-center h-full min-h-64 text-center gap-4">
                <div className="w-10 h-10 bg-[#C8102E] flex items-center justify-center">
                  <Send size={16} className="text-white" />
                </div>
                <h3 className="text-white" style={{ fontFamily: HEADING, fontWeight: 700, fontSize: "26px", letterSpacing: "-0.01em" }}>
                  Thank you.
                </h3>
                <p className="text-white/45" style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", lineHeight: 1.6 }}>
                  Your enquiry has been sent. I will be in touch within 24 hours to confirm your walk.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <p className="text-white/30 uppercase mb-6" style={{ fontFamily: MONO, fontSize: "10px", letterSpacing: "0.2em" }}>
                  Enquiry Form
                </p>

                {[
                  { key: "name", label: "Your name", type: "text", required: true },
                  { key: "email", label: "Email address", type: "email", required: true },
                  { key: "preferredDate", label: "Preferred date", type: "date", required: false },
                  { key: "groupSize", label: "Group size", type: "text", required: false },
                ].map(({ key, label, type, required }) => (
                  <div key={key}>
                    <label className="block text-white/30 uppercase mb-1.5" style={{ fontFamily: MONO, fontSize: "9px", letterSpacing: "0.14em" }}>
                      {label}
                    </label>
                    <input
                      id={key}
                      name={key}
                      type={type}
                      required={required}
                      className="w-full bg-white/5 border border-white/12 text-white px-4 py-3 focus:outline-none focus:border-[#C8102E] transition-colors"
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px" }}
                    />
                    <ValidationError prefix={label} field={key} errors={state.errors} className="text-[#C8102E] text-xs mt-1" />
                  </div>
                ))}

                <div>
                  <label className="block text-white/30 uppercase mb-1.5" style={{ fontFamily: MONO, fontSize: "9px", letterSpacing: "0.14em" }}>
                    Nature of the visit
                  </label>
                  <input
                    id="visitNature"
                    name="visitNature"
                    type="text"
                    placeholder="Curious visitor, corporate team, academic research, family visit, other..."
                    className="w-full bg-white/5 border border-white/12 text-white placeholder-white/20 px-4 py-3 focus:outline-none focus:border-[#C8102E] transition-colors"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px" }}
                  />
                </div>

                <div>
                  <label className="block text-white/30 uppercase mb-1.5" style={{ fontFamily: MONO, fontSize: "9px", letterSpacing: "0.14em" }}>
                    Any questions or context
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    className="w-full bg-white/5 border border-white/12 text-white px-4 py-3 focus:outline-none focus:border-[#C8102E] transition-colors resize-none"
                    style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px" }}
                  />
                  <ValidationError prefix="Message" field="message" errors={state.errors} className="text-[#C8102E] text-xs mt-1" />
                </div>

                <button
                  type="submit"
                  disabled={state.submitting}
                  className="w-full bg-[#C8102E] text-white py-4 hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-60"
                  style={{ fontFamily: MONO, fontWeight: 500, fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase" }}
                >
                  {state.submitting ? (
                    <>
                      <Loader2 size={12} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={12} />
                      Send Enquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
