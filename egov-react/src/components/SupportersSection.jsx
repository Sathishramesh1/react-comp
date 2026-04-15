export default function SupportersSection({ supporters }) {
  return (
    <section className="supporters" id="supporters">
      <div className="container">
        <h2 className="section-title supporters-title">
          Our <span>Supporters</span>
        </h2>
        <div className="supporters-grid">
          {supporters.map((item) => (
            <div key={item.sublabel} className="supporter-logo">
              <div className="supporter-mark">{item.name}</div>
              <div className="supporter-name">{item.sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
