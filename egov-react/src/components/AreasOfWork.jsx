import { AREAS } from '../data/landingContent'

function AreaCard({ className, value, text, imageSrc }) {
  return (
    <article className={`area-card ${className}`}>
      <div className="area-card-top">
        <div className="area-card-number">{value}</div>
        <div className="area-card-text">{text}</div>
        <a href="#journey" className="area-card-btn">
          Read More
        </a>
      </div>
      <div className="area-illus">
        <img src={imageSrc} alt="" />
      </div>
    </article>
  )
}

export default function AreasOfWork({ hospitalImage, certificateImage }) {
  return (
    <section className="features areas-panel" id="areas">
      <div className="container">
        <div className="areas-surface">
          <div className="row align-items-center g-5">
            <div className="col-lg-4">
              <h2 className="areas-title">
                Big problems need
                <br />
                <span>bold approaches</span>
              </h2>

              <div className="areas-pills">
                {AREAS.map((area, index) => (
                  <a
                    key={area}
                    href="#areas"
                    className={`areas-pill ${index === 0 ? 'active' : ''}`}
                  >
                    {area}
                  </a>
                ))}
              </div>
            </div>

            <div className="col-lg-8">
              <div className="row g-4">
                <div className="col-sm-6">
                  <AreaCard
                    className="area-card--teal"
                    value={
                      <>
                        210<span>+</span>
                      </>
                    }
                    text="cities LIVE with 10BedICU across India"
                    imageSrc={hospitalImage}
                  />
                </div>

                <div className="col-sm-6">
                  <AreaCard
                    className="area-card--blue"
                    value="2 Bn"
                    text="COVID-19 vaccination certificates issued"
                    imageSrc={certificateImage}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
