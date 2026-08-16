export function SectionHeader({ kicker, title, compact = false }) {
  return (
    <div className={compact ? 'section-heading compact' : 'section-heading'}>
      <div>
        {kicker && <p className="section-kicker">{kicker}</p>}
        <h2>{title}</h2>
      </div>
    </div>
  )
}
