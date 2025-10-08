import React from "react";
import ProductCard from "../../components/ProductCard/ProductCard";
import styles from "./Shop.module.css";

const Shop = () => {
  // Placeholder product data (you'll fetch this from your backend later)
  const products = [
    {
      id: 1,
      name: "Traditional Kemis",
      price: 1200.0,
      imageUrl: "https://via.placeholder.com/200/FFD700/000000?text=Kemis1",
    },
    {
      id: 2,
      name: "Modern Habesha Dress",
      price: 1500.0,
      imageUrl: "https://via.placeholder.com/200/F0E68C/000000?text=Dress2",
    },
    {
      id: 3,
      name: "Men's Habesha Shirt",
      price: 800.0,
      imageUrl: "https://via.placeholder.com/200/DEB887/000000?text=Shirt3",
    },
    {
      id: 4,
      name: "Children's Outfit",
      price: 600.0,
      imageUrl: "https://via.placeholder.com/200/FFF8DC/000000?text=Child4",
    },
    {
      id: 5,
      name: "Hand-woven Scarf",
      price: 350.0,
      imageUrl: "https://via.placeholder.com/200/B0C4DE/000000?text=Scarf5",
    },
    {
      id: 6,
      name: "Traditional Tunic",
      price: 950.0,
      imageUrl: "https://via.placeholder.com/200/DDA0DD/000000?text=Tunic6",
    },
  ];

  return (
    <div className={styles.shopPage}>
      <h1>Our Habesha Collection</h1>
      <div className={styles.filters}>
        {/* Placeholder for filters */}
        <select>
          <option>All Categories</option>
          <option>Women's</option>
          <option>Men's</option>
          <option>Children's</option>
        </select>
        <input type="text" placeholder="Search products..." />
      </div>
      <div className={styles.productsGrid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Shop;
