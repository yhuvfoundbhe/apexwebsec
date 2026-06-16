"use client";

export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 cyber-grid opacity-[0.35]" />
      <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-primary/8 blur-[120px] animate-pulse-glow" />
      <div className="absolute top-1/3 -right-32 h-[420px] w-[420px] rounded-full bg-primary-dark/10 blur-[100px] animate-pulse-glow [animation-delay:1.5s]" />
      <div className="absolute -bottom-32 left-1/3 h-[380px] w-[380px] rounded-full bg-accent/8 blur-[100px] animate-pulse-glow [animation-delay:3s]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
    </div>
  );
}
