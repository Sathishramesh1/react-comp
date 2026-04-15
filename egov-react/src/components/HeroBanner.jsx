export default function HeroBanner({ imageSrc }) {
  return (
    <section className="hero" id="home">
      <div className="container hero-inner-grid">
        <div className="hero-copy">
          <h1>
            20 years of digital transformation in public service delivery
            <strong>It&apos;s possible.</strong>
          </h1>
          <p>
            Catalysts. Ecosystem enablers. Problem solvers. At eGov, we&apos;re driven by
            the power of open digital infrastructure and ecosystems to help governments
            deliver accessible, inclusive and transparent services to every citizen.
          </p>
          <div className="hero-actions">
            <a href="#areas" className="btn-primary-egov">
              Our Approach
            </a>
            <a href="#journey" className="btn-outline-egov">
              Our Impact
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual__backdrop" aria-hidden="true" />
          <div className="hero-visual__card">
            <img src={imageSrc} alt="Citizen using digital public services" />
          </div>
        </div>
      </div>
    </section>
  )
}
