import React from "react";
import ProductCard from "../../components/ProductCard/ProductCard";
import styles from "./Home.module.css";

const Home = () => {
  // Placeholder product data
  const featuredProducts = [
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
  ];

  return (
    <div className={styles.homePage}>
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h1>Experience the Elegance of Ethiopian Tradition</h1>
          <p>Discover authentic and modern Habesha attire.</p>
          <button className={styles.shopNowButton}>Shop Now</button>
        </div>
        {/* Placeholder for hero image */}
        {/* You would replace this with an actual image later */}
        <div className={styles.heroImagePlaceholder}>
          {/* An example image of Habesha clothing */}
          <img
            src="https://via.placeholder.com/600x400/8B4513/FFFFFF?text=Habesha+Attire"
            alt="Ethiopian Traditional Dress"
          />
        </div>
      </section>

      <section className={styles.featuredProducts}>
        <h2>Featured Collections</h2>
        <div className={styles.productsGrid}>
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className={styles.testimonials}>
        <h2>What Our Customers Say</h2>
        <div className={styles.testimonialCards}>
          <div className={styles.testimonialCard}>
            <p>
              "Absolutely stunning designs and excellent quality! Highly
              recommend."
            </p>
            <h4>- Eden G.</h4>
          </div>
          <div className={styles.testimonialCard}>
            <p>
              "The best place to find authentic Habesha clothes. My family loved
              their outfits!"
            </p>
            <h4>- Solomon A.</h4>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
