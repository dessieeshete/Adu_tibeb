import React from "react";
import styles from "./Cart.module.css";

const Cart = () => {
  // Placeholder cart items
  const cartItems = [
    {
      id: 1,
      name: "Traditional Kemis",
      price: 1200.0,
      quantity: 1,
      imageUrl: "https://via.placeholder.com/100?text=Item1",
    },
    {
      id: 2,
      name: "Modern Habesha Dress",
      price: 1500.0,
      quantity: 2,
      imageUrl: "https://via.placeholder.com/100?text=Item2",
    },
  ];

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className={styles.cartPage}>
      <h1>Your Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <p>
          Your cart is empty. <a href="/shop">Start shopping!</a>
        </p>
      ) : (
        <div className={styles.cartContent}>
          <div className={styles.cartItems}>
            {cartItems.map((item) => (
              <div key={item.id} className={styles.cartItem}>
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className={styles.itemImage}
                />
                <div className={styles.itemDetails}>
                  <h3>{item.name}</h3>
                  <p>Price: ETB {item.price.toFixed(2)}</p>
                  <div className={styles.quantityControl}>
                    <button>-</button>
                    <span>{item.quantity}</span>
                    <button>+</button>
                  </div>
                  <button className={styles.removeButton}>Remove</button>
                </div>
                <p className={styles.itemTotal}>
                  ETB {(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
          <div className={styles.cartSummary}>
            <h2>Order Summary</h2>
            <p>
              Subtotal: <span>ETB {subtotal.toFixed(2)}</span>
            </p>
            <p>
              Shipping: <span>Calculated at checkout</span>
            </p>
            <h3>
              Total: <span>ETB {subtotal.toFixed(2)}</span>
            </h3>
            <button className={styles.checkoutButton}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
