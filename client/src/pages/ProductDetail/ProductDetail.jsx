import React from "react";
import { useParams } from "react-router-dom";
import SizeInputForm from "../../components/SizeInputForm/SizeInputForm";
import styles from "./ProductDetail.module.css";

const ProductDetail = () => {
  const { id } = useParams(); // Get product ID from URL

  // Placeholder product data (you'll fetch this from your backend later)
  const product = {
    id: id,
    name: `Habesha Dress #${id}`,
    description: `This is a beautiful Habesha traditional dress, meticulously crafted with high-quality Ethiopian cotton and intricate hand-woven patterns. Perfect for special occasions. Each dress is unique.`,
    price: 1350.0,
    imageUrl: `https://via.placeholder.com/400/9932CC/FFFFFF?text=Dress+${id}`,
    gallery: [
      `https://via.placeholder.com/150/9932CC/FFFFFF?text=View1`,
      `https://via.placeholder.com/150/8A2BE2/FFFFFF?text=View2`,
      `https://via.placeholder.com/150/DA70D6/FFFFFF?text=View3`,
    ],
    averageRating: 4.5,
    reviews: [
      {
        id: 1,
        user: "Aisha M.",
        rating: 5,
        comment: "Stunning! Even better in person.",
      },
      {
        id: 2,
        user: "Bete L.",
        rating: 4,
        comment: "Good quality, fast shipping.",
      },
    ],
  };

  const handleSaveSizes = (sizes) => {
    console.log("Custom sizes to add to cart:", sizes);
    // Here you would typically pass these sizes to an addToCart function
  };

  if (!product) {
    return <div className={styles.loading}>Product not found!</div>;
  }

  return (
    <div className={styles.productDetailPage}>
      <div className={styles.imageGallery}>
        <img
          src={product.imageUrl}
          alt={product.name}
          className={styles.mainImage}
        />
        <div className={styles.thumbnailGallery}>
          {product.gallery.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`${product.name} thumbnail ${index + 1}`}
              className={styles.thumbnail}
            />
          ))}
        </div>
      </div>

      <div className={styles.detailsSection}>
        <h1>{product.name}</h1>
        <p className={styles.price}>ETB {product.price.toFixed(2)}</p>
        <div className={styles.rating}>
          {"⭐".repeat(Math.round(product.averageRating))} (
          {product.averageRating})
        </div>
        <p className={styles.description}>{product.description}</p>

        <SizeInputForm onSaveSizes={handleSaveSizes} />

        <div className={styles.actions}>
          <input
            type="number"
            min="1"
            defaultValue="1"
            className={styles.quantityInput}
          />
          <button className={styles.addToCartButton}>Add to Cart</button>
        </div>

        <div className={styles.reviewsSection}>
          <h2>Customer Reviews</h2>
          {product.reviews.length > 0 ? (
            product.reviews.map((review) => (
              <div key={review.id} className={styles.reviewCard}>
                <p className={styles.reviewRating}>
                  {"⭐".repeat(review.rating)}
                </p>
                <p className={styles.reviewComment}>"{review.comment}"</p>
                <p className={styles.reviewUser}>- {review.user}</p>
              </div>
            ))
          ) : (
            <p>No reviews yet. Be the first!</p>
          )}
          <button className={styles.addReviewButton}>Write a Review</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
