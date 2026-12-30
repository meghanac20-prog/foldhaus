const items = ['Residential', 'Hospitality', 'Commercial', 'Landscape', 'Bespoke Luxury', 'Interiors']

export default function Marquee() {
  const row = (
    <span className="inline-flex items-center gap-16">
      {items.map((t, i) => (
        <span key={i} className="inline-flex items-center gap-16">
          {t}
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#374D55]" aria-hidden />
        </span>
      ))}
    </span>
  )

  return (
    <div className="border-t border-b border-[#141413] overflow-hidden bg-[#F7F7F7]">
      <div
        className="marquee-track flex gap-16 py-[22px] whitespace-nowrap"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '28px',
          fontWeight: 300,
          letterSpacing: '-0.01em',
        }}
      >
        {row}{row}{row}{row}
      </div>
      <style>{`
        /* Moves by exactly one row of words (a quarter of the track, counting the 4rem gaps),
           so it loops without a jump and the speed doesn't depend on the screen width. */
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(calc((-100% - 4rem) / 4)); }
        }
        .marquee-track { width: max-content; animation: marquee 120s linear infinite; }
        @media (max-width: 1023.98px) {
          .marquee-track { animation-duration: 30s; }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }
      `}</style>
    </div>
  )
}
