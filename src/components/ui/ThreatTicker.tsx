"use client";

const alerts = [
  "DDoS mitigation protocols active",
  "Threat intelligence feeds synchronized",
  "Global incident response team on standby",
  "Zero-trust assessment framework enabled",
  "SSL/TLS monitoring operational",
];

export default function ThreatTicker() {
  const items = [...alerts, ...alerts];

  return (
    <div className="fixed top-[4.25rem] md:top-[4.75rem] left-0 right-0 z-40 overflow-hidden border-b border-primary/10 bg-[#020617]/80 backdrop-blur-sm">
      <div className="flex items-center gap-3 px-4 py-2">
        <span className="shrink-0 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Live
        </span>
        <div className="overflow-hidden flex-1">
          <div className="flex w-max animate-marquee gap-10">
            {items.map((item, i) => (
              <span key={i} className="text-xs text-muted whitespace-nowrap">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
