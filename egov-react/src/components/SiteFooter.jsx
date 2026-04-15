export default function SiteFooter({ usefulLinks, platformLinks }) {
  return (
    <footer className="site-footer" id="footer">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4 col-md-6">
            <div className="footer-brand">eGOV</div>
            <p className="footer-tagline">
              Catalysing digital transformation in public service delivery at speed
              and scale.
            </p>
            <div className="footer-socials">
              <a href="#footer" className="social-icon" aria-label="Facebook">
                <i className="bi bi-facebook" />
              </a>
              <a href="#footer" className="social-icon" aria-label="Twitter">
                <i className="bi bi-twitter-x" />
              </a>
              <a href="#footer" className="social-icon" aria-label="LinkedIn">
                <i className="bi bi-linkedin" />
              </a>
              <a href="#footer" className="social-icon" aria-label="YouTube">
                <i className="bi bi-youtube" />
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <div className="footer-heading">Useful Links</div>
            {usefulLinks.map((item) => (
              <a key={item} href="#home" className="footer-link">
                {item}
              </a>
            ))}
          </div>

          <div className="col-lg-2 col-md-6">
            <div className="footer-heading">Platform</div>
            {platformLinks.map((item) => (
              <a key={item} href="#digit" className="footer-link">
                {item}
              </a>
            ))}
          </div>

          <div className="col-lg-4 col-md-6">
            <div className="footer-heading">Subscribe Now</div>
            <p className="footer-subscribe-blurb">
              Receive regular updates of our monthly newsletter DOT in your inbox.
            </p>
            <div className="footer-subscribe d-flex">
              <input type="email" placeholder="Enter your email" />
              <button type="button" aria-label="Subscribe">
                <i className="bi bi-send-fill" />
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 eGov. All Rights Reserved.</p>
          <div className="footer-bottom-links">
            <a href="#footer">Privacy Policy</a>
            <a href="#footer">Terms and Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
