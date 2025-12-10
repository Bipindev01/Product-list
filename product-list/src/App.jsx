import React, { useState } from "react";
import "./App.css";

// Mock product data with real images
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 100,
    category: "Category A",
    rating: 4.5,
    image:
      "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6267/6267219_rd.jpghttps://images-na.ssl-images-amazon.com/images/I/81g1xQK-llL._AC_SL1500_.jpg",
  },
  {
    id: 2,
    name: "Gaming Mouse",
    price: 200,
    category: "Category B",
    rating: 4.0,
    image:
      "https://images-na.ssl-images-amazon.com/images/I/81g1xQK-llL._AC_SL1500_.jpg",
  },
  {
    id: 3,
    name: "Running Shoes",
    price: 150,
    category: "Category A",
    rating: 3.8,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 4,
    name: "Casual T-Shirt",
    price: 250,
    category: "Category B",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 5,
    name: "Coffee Mug",
    price: 80,
    category: "Category C",
    rating: 3.5,
    image:
      "https://ik.imagekit.io/2xkwa8s1i/img/mugandkullhad/coffeemug/dazzle/1.jpg?tr=w-1200",
  },
  {
    id: 6,
    name: "Desk Lamp",
    price: 300,
    category: "Category C",
    rating: 4.9,
    image:
      "https://i5.walmartimages.com/asr/c16f30a6-d661-46d5-9fba-4d60d0cf1a5c.86fb2b28f5849ef6c62f000070ab11e2.jpeg",
  },
];

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="navbar-title">Product Listing</h1>
    </nav>
  );
}

function FiltersBar({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  sortOption,
  setSortOption,
  categories,
}) {
  return (
    <div className="filters-bar">
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="select-input"
      >
        <option value="All">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        className="select-input"
      >
        <option value="none">Sort by</option>
        <option value="price-low-high">Price: Low to High</option>
        <option value="price-high-low">Price: High to Low</option>
        <option value="rating-high-low">Rating: High to Low</option>
        <option value="rating-low-high">Rating: Low to High</option>
      </select>
    </div>
  );
}

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />
      <h3 className="product-name">{product.name}</h3>
      <p className="product-category">{product.category}</p>
      <p className="product-price">₹ {product.price}</p>
      <p className="product-rating">Rating: {product.rating}</p>
      <button
        className="add-to-cart-btn"
        onClick={() => onAddToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return <p className="no-products">No products found.</p>;
  }

  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("none");

  const categories = Array.from(new Set(products.map((p) => p.category)));

  const filtered = products
    .filter((p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((p) =>
      selectedCategory === "All" ? true : p.category === selectedCategory
    );

  const sorted = [...filtered].sort((a, b) => {
    if (sortOption === "price-low-high") return a.price - b.price;
    if (sortOption === "price-high-low") return b.price - a.price;
    if (sortOption === "rating-high-low") return b.rating - a.rating;
    if (sortOption === "rating-low-high") return a.rating - b.rating;
    return 0;
  });

  const handleAddToCart = (product) => {
    console.log("Added to cart:", product.name);
    alert(`Added to cart: ${product.name}`);
  };

  return (
    <div className="app">
      <Navbar />

      <main className="content">
        <FiltersBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          sortOption={sortOption}
          setSortOption={setSortOption}
          categories={categories}
        />

        <ProductList
          products={sorted}
          onAddToCart={handleAddToCart}
        />
      </main>
    </div>
  );
}

export default App;
