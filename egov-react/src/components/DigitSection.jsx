export default function DigitSection({ platformImage }) {
  return (
    <section className="digit-section" id="digit">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="digit-logo-wrap">
              <div className="digit-tag">by eGov Foundation</div>
              <h2 className="digit-title">
                Our open source
                <strong> technology-for-good platform</strong>
              </h2>
              <p className="digit-desc">
                DIGIT, short for Digital Infrastructure for Governance, Inclusion and
                Transformation, is eGov&apos;s open-source platform with reusable building
                blocks and shared registries to build services across sectors.
              </p>
              <a href="#latest" className="btn-digit">
                Explore the platform
              </a>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="digit-img-wrap">
              <img src={platformImage} alt="DIGIT platform illustration" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
