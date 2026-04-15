import { NAV_ITEMS } from '../data/landingContent'

function NavDropdown({ item }) {
  if (!item.children) {
    return (
      <li className="nav-item">
        <a className="nav-link" href={item.href}>
          {item.label}
        </a>
      </li>
    )
  }

  return (
    <li className="nav-item dropdown">
      <a
        className="nav-link dropdown-toggle"
        href={item.href}
        role="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        {item.label}
      </a>
      <ul className="dropdown-menu">
        {item.children.map((child) => (
          <li key={child.label}>
            <a className="dropdown-item" href={child.href}>
              {child.label}
            </a>
          </li>
        ))}
      </ul>
    </li>
  )
}

export default function Header() {
  return (
    <header className="topbar">
      <nav className="navbar navbar-expand-lg navbar-light egov-navbar">
        <div className="container">
          <a
            className="navbar-brand egov-brand d-flex align-items-center gap-2"
            href="#home"
            aria-label="eGov home"
          >
            <span className="egov-brand__wordmark">
              eGOV<sup>®</sup>
            </span>
            <span className="egov-brand__subline">FOUNDATION</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navMenu"
            aria-controls="navMenu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="navMenu">
            <ul className="navbar-nav mx-auto gap-1">
              {NAV_ITEMS.map((item) => (
                <NavDropdown key={item.label} item={item} />
              ))}
            </ul>

            <div className="nav-actions d-flex align-items-center gap-3 mt-3 mt-lg-0">
              <a href="#home" className="nav-meta-link">
                Partner
              </a>
              <a href="#footer" className="nav-meta-link">
                Contact Us
              </a>
              <a href="#home" className="nav-lang">
                ENG
              </a>
              <a href="#latest" className="nav-search" aria-label="Search latest products">
                <i className="bi bi-search" />
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
