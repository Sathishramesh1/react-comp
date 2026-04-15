import React, { useState, useEffect } from 'react';

const LandingPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    // Simulate an API fetch
    const fetchProducts = async () => {
      setLoading(true);
      // Fake delay to show the loading state
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // Mock data
      const mockProducts = [
        { id: 1, name: 'Wireless Headphones', price: 99.99, category: 'Electronics', image: 'https://via.placeholder.com/300x200?text=Headphones' },
        { id: 2, name: 'Running Shoes', price: 59.99, category: 'Sports', image: 'https://via.placeholder.com/300x200?text=Shoes' },
        { id: 3, name: 'Smartphone 12 Pro', price: 899.99, category: 'Electronics', image: 'https://via.placeholder.com/300x200?text=Smartphone' },
        { id: 4, name: 'Coffee Maker', price: 49.99, category: 'Home', image: 'https://via.placeholder.com/300x200?text=Coffee+Maker' },
        { id: 5, name: 'Yoga Mat', price: 29.99, category: 'Sports', image: 'https://via.placeholder.com/300x200?text=Yoga+Mat' },
        { id: 6, name: 'Desk Lamp', price: 39.99, category: 'Home', image: 'https://via.placeholder.com/300x200?text=Desk+Lamp' },
      ];
      
      setProducts(mockProducts);
      setLoading(false);
    };
    
    fetchProducts();
  }, []);

  // Get unique categories for the filter dropdown
  const categories = ['All', ...new Set(products.map(p => p.category))];

  // Filter products based on search query and selected category
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container py-5">
      <h1 className="mb-4 text-center">Latest at eGov</h1>
      
      {/* Filters Section */}
      <div className="row mb-5 justify-content-center">
        <div className="col-md-5 mb-3 mb-md-0">
          <input 
            type="text" 
            className="form-control" 
            placeholder="Search products by name..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <select 
            className="form-select form-control" 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '200px' }}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : filteredProducts.length > 0 ? (
        <div className="row">
          {filteredProducts.map((product) => (
            <div className="col-md-6 col-lg-4 mb-4" key={product.id}>
              <div className="card h-100 shadow-sm">
                <img src={product.image} className="card-img-top" alt={product.name} />
                <div className="card-body">
                  <h5 className="card-title">{product.name}</h5>
                  <h6 className="card-subtitle mb-2 text-muted">${product.price.toFixed(2)}</h6>
                  <span className="badge bg-secondary mt-2">{product.category}</span>
                </div>
                <div className="card-footer bg-transparent border-top-0">
                  <button className="btn btn-primary w-100">View Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="alert alert-warning text-center shadow-sm" role="alert">
          No results found. Try adjusting your search or category filter.
        </div>
      )}
    </div>
  );
};

export default LandingPage;