import React from "react";
import { Link } from "react-router-dom";
import styles from "./ProductCard.module.css";

const ProductCard = ({ product }) => {
  return (
    <div className={styles.productCard}>
      <Link to={`/product/${product.id}`}>
        <img
          src={product.imageUrl || "https://via.placeholder.com/200"}
          alt={product.name}
          className={styles.productImage}
        />
        <h3 className={styles.productName}>{product.name}</h3>
      </Link>
      <p className={styles.productPrice}>ETB {product.price.toFixed(2)}</p>
      <button className={styles.addToCartButton}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
