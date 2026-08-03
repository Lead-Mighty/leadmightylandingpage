// An honest stand-in for a logo wall: no invented customer marks, just the kinds
// of operations the three products are actually running in today.
const AUDIENCES = [
  "SMEs",
  "Scale-ups",
  "Military units",
  "Canteens",
  "Restaurants",
  "Agencies",
  "Clinics",
  "Logistics",
  "Professional services",
  "Franchises",
];

export function AudienceMarquee() {
  const items = [...AUDIENCES, ...AUDIENCES];
  return (
    <section className="relative border-y py-7" style={{ borderColor: "var(--lm-line)" }}>
      <p className="lm-eyebrow mb-5 text-center">In use across —</p>
      <div
        className="relative overflow-hidden"
        style={{
          maskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
        }}
      >
        <div className="lm-marquee-track gap-10 pr-10">
          {items.map((a, i) => (
            <span
              key={i}
              className="lm-display lm-display--tight whitespace-nowrap text-lg"
              style={{ color: "var(--lm-muted)" }}
            >
              {a}
              <span className="ml-10" style={{ color: "var(--lm-volt)" }}>
                /
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
