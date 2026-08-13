import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_BASE_URL = 'http://localhost:5001/api'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    category: ''
  })

  // Fetch all products
  const fetchProducts = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await axios.get(`${API_BASE_URL}/products`)
      setProducts(response.data.data || [])
    } catch (err) {
      setError('Failed to fetch products. Make sure the backend is running on localhost:5001')
      console.error('Error fetching products:', err)
    } finally {
      setLoading(false)
    }
  }

  // Load products on component mount
  useEffect(() => {
    fetchProducts()
  }, [])

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Handle form submission to add product
  const handleAddProduct = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!formData.name || !formData.price) {
      setError('Product name and price are required!')
      return
    }

    try {
      await axios.post(`${API_BASE_URL}/products`, {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        quantity: parseInt(formData.quantity) || 0,
        category: formData.category
      })

      setSuccess('Product added successfully!')
      setFormData({
        name: '',
        description: '',
        price: '',
        quantity: '',
        category: ''
      })

      // Refresh product list
      fetchProducts()

      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError('Failed to add product. Please try again.')
      console.error('Error adding product:', err)
    }
  }

  // Handle delete product
  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return
    }

    try {
      await axios.delete(`${API_BASE_URL}/products/${id}`)
      setSuccess('Product deleted successfully!')
      fetchProducts()
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError('Failed to delete product. Please try again.')
      console.error('Error deleting product:', err)
    }
  }

  return (
    <div className="container">
      <header>
        <h1>🛍️ Product Catalogue</h1>
        <p className="subtitle">Manage your products with ease</p>
      </header>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <div className="main-content">
        {/* Add Product Form */}
        <div className="card">
          <h2>➕ Add New Product</h2>
          <form onSubmit={handleAddProduct}>
            <div className="form-group">
              <label htmlFor="name">Product Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter product name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter product description"
              ></textarea>
            </div>

            <div className="form-group">
              <label htmlFor="price">Price (₹) *</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="Enter product price"
                step="0.01"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="quantity">Quantity</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder="Enter quantity"
                min="0"
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Category</label>
              <input
                type="text"
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                placeholder="e.g., Electronics, Accessories"
              />
            </div>

            <button type="submit">Add Product</button>
          </form>
        </div>

        {/* Product Statistics */}
        <div className="card">
          <h2>📊 Statistics</h2>
          <div style={{ padding: '20px', textAlign: 'center' }}>
            <div style={{ marginBottom: '30px' }}>
              <p style={{ fontSize: '0.9em', color: '#666', marginBottom: '10px' }}>Total Products</p>
              <p style={{ fontSize: '3em', color: '#667eea', fontWeight: 'bold' }}>
                {products.length}
              </p>
            </div>

            {products.length > 0 && (
              <>
                <div style={{ marginBottom: '30px' }}>
                  <p style={{ fontSize: '0.9em', color: '#666', marginBottom: '10px' }}>Total Inventory Value</p>
                  <p style={{ fontSize: '2em', color: '#764ba2', fontWeight: 'bold' }}>
                    ₹{products.reduce((sum, p) => sum + (p.price * p.quantity), 0).toFixed(2)}
                  </p>
                </div>

                <div>
                  <p style={{ fontSize: '0.9em', color: '#666', marginBottom: '10px' }}>Average Price</p>
                  <p style={{ fontSize: '2em', color: '#667eea', fontWeight: 'bold' }}>
                    ₹{(products.reduce((sum, p) => sum + p.price, 0) / products.length).toFixed(2)}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Products List */}
      <div className="products-section">
        <h2>📦 Products List</h2>
        
        {loading && <div className="loading">Loading products...</div>}
        
        {!loading && products.length === 0 && (
          <div className="empty-state">
            <p>No products found. Add your first product to get started!</p>
          </div>
        )}

        {!loading && products.length > 0 && (
          <div className="products-list">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <h3>{product.name}</h3>
                {product.description && <p>{product.description}</p>}
                
                <div className="product-price">₹{product.price.toFixed(2)}</div>
                
                <div>
                  <span className="product-quantity">Stock: {product.quantity}</span>
                  {product.category && (
                    <span className="product-category">{product.category}</span>
                  )}
                </div>

                <button 
                  className="delete-btn"
                  onClick={() => handleDeleteProduct(product.id)}
                >
                  🗑️ Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
