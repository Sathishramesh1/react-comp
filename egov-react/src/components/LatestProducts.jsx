import { useEffect, useMemo, useState } from 'react'
import { PRODUCTS } from '../data/products'

const TAB_ORDER = [
  "What's New",
  'Articles',
  'Whitepapers',
  'Case Studies',
  'Strategy Papers',
  'Videos',
  'Newsletter',
]

function formatPrice(value) {
  if (!Number.isFinite(value) || value <= 0) return 'Free'

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

function ProductSkeleton() {
  return (
    <article className="latest-card latest-card--skeleton" aria-hidden="true">
      <div className="latest-skeleton latest-skeleton--image" />
      <div className="latest-card__body">
        <div className="latest-skeleton latest-skeleton--title" />
        <div className="latest-skeleton latest-skeleton--text" />
        <div className="latest-skeleton latest-skeleton--tags" />
      </div>
    </article>
  )
}

function ProductCard({ product }) {
  return (
    <article className="latest-card">
      <img src={product.imageUrl} alt={product.name} className="latest-card__image" loading="lazy" />
      <div className="latest-card__body">
        <div className="latest-card__category">{product.category}</div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="latest-card__meta">
          <span>{product.author}</span>
          <span>{product.date}</span>
        </div>
        <div className="latest-card__footer">
          <div className="latest-card__tags">
            {product.tags.slice(0, 3).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <strong>{formatPrice(product.price)}</strong>
        </div>
      </div>
    </article>
  )
}

export default function LatestProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState("What's New")

  useEffect(() => {
    let active = true

    const timer = window.setTimeout(() => {
      if (!active) return
      setProducts(PRODUCTS)
      setLoading(false)
    }, 850)

    return () => {
      active = false
      window.clearTimeout(timer)
    }
  }, [])

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return products.filter((product) => {
      const matchesCategory =
        category === "What's New" ? true : product.category === category
      const matchesQuery =
        normalizedQuery.length === 0 ||
        product.name.toLowerCase().includes(normalizedQuery)

      return matchesCategory && matchesQuery
    })
  }, [category, products, query])

  return (
    <section className="latest" id="latest">
      <div className="container">
        <div className="latest-head">
          <h2 className="section-title">
            Latest at <span className="text-egov-orange">eGov</span>
          </h2>
          <label className="latest-search" htmlFor="latest-search">
            <i className="bi bi-search" aria-hidden="true" />
            <input
              id="latest-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name"
              aria-label="Search products by name"
            />
          </label>
        </div>

        <div className="tab-filter" role="tablist" aria-label="Latest product categories">
          {TAB_ORDER.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={category === item}
              className={category === item ? 'tab-btn active-orange' : 'tab-btn'}
              onClick={() => setCategory(item)}
              disabled={loading}
            >
              {item}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="latest-grid">
            {Array.from({ length: 3 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="latest-grid">
            {filteredProducts.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="latest-empty" role="status">
            <h3>No results found</h3>
            <p>Try another search term or switch to a different content category.</p>
            <button
              type="button"
              className="btn-primary-egov"
              onClick={() => {
                setQuery('')
                setCategory("What's New")
              }}
            >
              Reset filters
            </button>
          </div>
        )}

        {!loading && filteredProducts.length > 0 ? (
          <div className="latest-cta">
            <a href="#latest" className="see-all-btn">
              See All
            </a>
          </div>
        ) : null}
      </div>
    </section>
  )
}
