export default function JourneySection({ leftCardImage, rightCardImage }) {
  return (
    <section className="impact" id="journey">
      <div className="container">
        <div className="text-center journey-copy">
          <h2 className="section-title section-title--journey">
            20 years of reimagining for citizens and
            <span> sustaining change</span>
          </h2>
          <p className="impact-intro mx-auto">
            Technology is powerful, but it is only one piece of the puzzle when it
            comes to enhancing the quality of life for every citizen. For 20 years,
            eGov has worked with local ecosystems to turn small steps into lasting,
            meaningful change.
          </p>
        </div>

        <div className="journey-media">
          <a className="video-thumb" href="#journey" aria-label="Watch story one">
            <img src={leftCardImage} alt="Journey story one" />
            <span className="video-play">
              <i className="bi bi-play-fill" />
            </span>
          </a>

          <a className="video-thumb" href="#journey" aria-label="Watch story two">
            <img src={rightCardImage} alt="Journey story two" />
            <span className="video-play video-play--orange">
              <i className="bi bi-play-fill" />
            </span>
          </a>
        </div>

        <div className="text-center mt-4">
          <a href="#home" className="btn-outline-egov">
            About Us
          </a>
        </div>
      </div>
    </section>
  )
}
