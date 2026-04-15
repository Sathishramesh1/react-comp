export default function ImpactHero({ backgroundImage }) {
  return (
    <section className="hero-hero">
      <div
        className="hero-bg"
        aria-hidden="true"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.70) 100%), url(${backgroundImage})`,
        }}
      />
      <div className="container hero-metric-wrap">
        <div className="hero-metric">
          <div className="hero-kicker">
            20 years of digital transformation in public service delivery
          </div>
          <div className="hero-big">
            1,000,000,100<span>+</span>
          </div>
          <div className="hero-big-label">
            Citizens availing public services through eGov&apos;s Digital Public Goods
            (DPG)
          </div>
        </div>

        <div className="hero-bottom-stats">
          <div className="hero-stat">
            <div className="hero-stat-number">
              1.1 Billion<span>+</span>
            </div>
            <div className="hero-stat-label">Public services delivered</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-number">
              50<span>+</span> partners
            </div>
            <div className="hero-stat-label">From technology, governments and NGOs</div>
          </div>
        </div>
      </div>
    </section>
  )
}
