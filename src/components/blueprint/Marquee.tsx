/** Marquee infinito (duas cópias do grupo) com fade nas bordas. */
export function Marquee({ items }: { items: readonly string[] }) {
  return (
    <div className="marquee border-y border-v2-border py-3" aria-hidden>
      {[0, 1].map((copy) => (
        <div key={copy} className="marquee-group">
          {items.map((item) => (
            <span
              key={item}
              className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.15em] text-v2-muted"
            >
              {item}
              <span className="mx-4 text-v2-muted2">+</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}
