import React, { useState } from "react";
import "./shop.css";

const products = [
  {
    id: 1,
    name: "iPhone 15",
    price: 999,
    category: "electronics",
    inStock: true,
  },
  {
    id: 2,
    name: "MacBook Pro",
    price: 1999,
    category: "electronics",
    inStock: true,
  },
  { id: 3, name: "T-shirt", price: 29, category: "clothing", inStock: true },
  { id: 4, name: "Jeans", price: 89, category: "clothing", inStock: false },
  {
    id: 5,
    name: "Coffee Maker",
    price: 149,
    category: "appliances",
    inStock: true,
  },
  {
    id: 6,
    name: "Headphones",
    price: 199,
    category: "electronics",
    inStock: true,
  },
];

function ShopApp() {
  const [cart, setCart] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");

  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      categoryFilter === "all" || product.category === categoryFilter;

    const priceMatch =
      priceFilter === "all" ||
      (priceFilter === "under100" && product.price < 100) ||
      (priceFilter === "100-500" &&
        product.price >= 100 &&
        product.price <= 500) ||
      (priceFilter === "over500" && product.price > 500);

    return categoryMatch && priceMatch;
  });

  const addToCart = (product) => {
    setCart([...cart, { ...product, quantity: 1 }]);
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="product-container">
      <h1>E-commerce Products</h1>
      <p>Day 5: List Rendering + Day 6: State Management</p>

      {/* Filters */}
      <div className="product-filters">
        <select
          className="filter-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="clothing">Clothing</option>
          <option value="appliances">Appliances</option>
        </select>

        <select
          className="filter-select"
          value={priceFilter}
          onChange={(e) => setPriceFilter(e.target.value)}
        >
          <option value="all">All Prices</option>
          <option value="under100">Under $100</option>
          <option value="100-500">$100 - $500</option>
          <option value="over500">Over $500</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductItem
            key={product.id}
            product={product}
            onAddToCart={addToCart}
          />
        ))}
      </div>

      {/* Cart */}
      {cart.length > 0 && (
        <div className="cart-section">
          <h3>Shopping Cart ({cart.length} items)</h3>
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} - ${item.price}
              </li>
            ))}
          </ul>
          <div className="cart-total">Total: ${total.toFixed(2)}</div>
        </div>
      )}
    </div>
  );
}

function ProductItem({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <div className="product-price">${product.price}</div>
      <p className="product-category">{product.category}</p>

      <p className={`stock ${product.inStock ? "in-stock" : "out-stock"}`}>
        {product.inStock ? "In Stock" : "Out of Stock"}
      </p>

      <button
        className="btn-primary"
        onClick={() => onAddToCart(product)}
        disabled={!product.inStock}
      >
        {product.inStock ? "Add to Cart" : "Out of Stock"}
      </button>
    </div>
  );
}

export default ShopApp;
